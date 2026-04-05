import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { pixelPurchase } from '@/utils/tiktokPixel';

const SPIN_SOUND_URL = 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3';
const LOSE_SOUND_URL = 'https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3';
const WIN_SOUND_URL = 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3';

type Phase = 'ready' | 'spinning' | 'lost-reveal' | 'lost' | 'won';

interface ConfettiPiece {
  id: number;
  x: number;
  color: string;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
  swayAmount: number;
}

function generateConfetti(count: number): ConfettiPiece[] {
  const colors = ['#FFE600', '#10B981', '#3B82F6', '#EF4444', '#F59E0B', '#8B5CF6', '#EC4899', '#14B8A6'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: colors[Math.floor(Math.random() * colors.length)],
    delay: Math.random() * 2,
    duration: 2.5 + Math.random() * 2,
    size: 6 + Math.random() * 8,
    rotation: Math.random() * 360,
    swayAmount: 20 + Math.random() * 40,
  }));
}

function ConfettiAnimation() {
  const [pieces] = useState(() => generateConfetti(60));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute confetti-piece"
          style={{
            left: `${piece.x}%`,
            top: '-20px',
            width: `${piece.size}px`,
            height: `${piece.size * 0.6}px`,
            backgroundColor: piece.color,
            borderRadius: '2px',
            transform: `rotate(${piece.rotation}deg)`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            ['--sway' as string]: `${piece.swayAmount}px`,
          }}
        />
      ))}
    </div>
  );
}

export default function Parabens() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>('ready');
  const [rotation, setRotation] = useState(0);
  const [spinCount, setSpinCount] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const purchaseFired = useRef(false);

  const spinAudioRef = useRef<HTMLAudioElement | null>(null);
  const loseAudioRef = useRef<HTMLAudioElement | null>(null);
  const winAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    spinAudioRef.current = new Audio(SPIN_SOUND_URL);
    loseAudioRef.current = new Audio(LOSE_SOUND_URL);
    winAudioRef.current = new Audio(WIN_SOUND_URL);

    spinAudioRef.current.volume = 0.5;
    loseAudioRef.current.volume = 0.6;
    winAudioRef.current.volume = 0.7;

    return () => {
      spinAudioRef.current?.pause();
      loseAudioRef.current?.pause();
      winAudioRef.current?.pause();
    };
  }, []);

  const playSound = useCallback((audio: HTMLAudioElement | null) => {
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  }, []);

  const stopSound = useCallback((audio: HTMLAudioElement | null) => {
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }, []);

  const prizes = [
    { text: '10% OFF', color: '#3B82F6', angle: 0 },
    { text: 'Tente Novamente', color: '#EF4444', angle: 72 },
    { text: 'Produto Grátis', color: '#10B981', angle: 144 },
    { text: 'Frete Grátis', color: '#F59E0B', angle: 216 },
    { text: 'Nada', color: '#6B7280', angle: 288 }
  ];

  const spinWheel = () => {
    if (phase === 'spinning') return;

    const newSpinCount = spinCount + 1;
    setSpinCount(newSpinCount);
    setPhase('spinning');

    playSound(spinAudioRef.current);

    const targetAngle = newSpinCount === 1 ? 288 : 144;

    const spins = 5;
    const extraDegrees = 360 * spins;
    const finalRotation = extraDegrees + (360 - targetAngle) - 36;

    setRotation(rotation + finalRotation);

    setTimeout(() => {
      stopSound(spinAudioRef.current);

      if (newSpinCount === 1) {
        playSound(loseAudioRef.current);
        setPhase('lost-reveal');
        // After showing the big "You Lost" message for 3 seconds, transition to roulette with try again
        setTimeout(() => {
          setPhase('lost');
        }, 3000);
      } else {
        playSound(winAudioRef.current);
        setShowConfetti(true);
        setPhase('won');

        // Fire Purchase only once on confirmed win (thank-you / confirmation step)
        if (!purchaseFired.current) {
          purchaseFired.current = true;
          pixelPurchase({
            content_type: 'product',
            content_ids: ['mercado-livre-oferta'],
            description: 'Oferta Mercado Livre - Produto Grátis',
            value: 159.90,
            currency: 'BRL',
            quantity: 1,
          });
        }

        setTimeout(() => {
          navigate('/resultado');
        }, 4000);
      }
    }, 4000);
  };

  const handleTryAgain = () => {
    setPhase('ready');
    setTimeout(() => {
      spinWheel();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white flex flex-col">
      {showConfetti && <ConfettiAnimation />}

      {/* FULL SCREEN "YOU LOST" REVEAL */}
      {phase === 'lost-reveal' && (
        <div className="fixed inset-0 z-40 bg-gradient-to-b from-red-50 to-white flex flex-col items-center justify-center px-6 animate-fade-in">
          <div className="w-full max-w-md text-center space-y-6">
            <div className="flex justify-center mb-4">
              <img
                src="https://i.ibb.co/kVxLVqG6/Logotipo-Mercado-Livre.png"
                alt="Logotipo Mercado Livre"
                className="h-7 object-contain"
              />
            </div>
            <div className="bg-red-100 rounded-full w-28 h-28 mx-auto flex items-center justify-center animate-bounce-slow">
              <i className="ri-emotion-sad-line text-7xl text-red-500"></i>
            </div>
            <h1 className="text-4xl font-extrabold text-red-600 animate-scale-in">
              Que pena, você perdeu!
            </h1>
            <p className="text-xl text-gray-700">
              Infelizmente você não ganhou desta vez...
            </p>
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-4 mt-4">
              <p className="text-lg font-semibold text-yellow-700">
                🎯 Mas você tem mais uma chance!
              </p>
            </div>
            <div className="flex justify-center gap-2 pt-4">
              <span className="inline-block w-3 h-3 rounded-full bg-red-400 animate-ping"></span>
              <span className="inline-block w-3 h-3 rounded-full bg-red-300 animate-ping" style={{ animationDelay: '0.3s' }}></span>
              <span className="inline-block w-3 h-3 rounded-full bg-red-200 animate-ping" style={{ animationDelay: '0.6s' }}></span>
            </div>
            <p className="text-base text-gray-500 pt-2">Aguarde...</p>
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-6">
            <img
              src="https://i.ibb.co/kVxLVqG6/Logotipo-Mercado-Livre.png"
              alt="Logotipo Mercado Livre"
              className="h-7 object-contain"
            />
          </div>

          {/* ROULETTE AREA - ready, spinning, and lost phases */}
          {(phase === 'ready' || phase === 'spinning' || phase === 'lost') && (
            <>
              {/* Try Again message - only shown after the big reveal */}
              {phase === 'lost' && (
                <div className="text-center space-y-3 mb-6 animate-fade-in">
                  <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-5 space-y-3">
                    <div className="bg-emerald-100 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                      <i className="ri-refresh-line text-4xl text-emerald-500"></i>
                    </div>
                    <h2 className="text-xl font-bold text-emerald-600">
                      Nova Tentativa 🍀
                    </h2>
                    <p className="text-base text-gray-700">
                      Gire novamente para ter o seu desconto!
                    </p>
                  </div>
                </div>
              )}

              {phase !== 'lost' && (
                <div className="text-center space-y-4 mb-8">
                  <div className="flex justify-center mb-4">
                    <div className="bg-[#FFE600] rounded-full p-4">
                      <i className="ri-trophy-fill text-5xl text-gray-900"></i>
                    </div>
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900">
                    Parabéns!
                  </h1>
                  <p className="text-lg text-gray-700">
                    Obrigado por preencher a pesquisa.
                  </p>
                  <p className="text-xl font-semibold text-gray-900">
                    Gire a roleta e ganhe um produto grátis!
                  </p>
                </div>
              )}

              <div className="relative flex justify-center items-center mb-8">
                <div className="absolute top-0 z-20" style={{ transform: 'translateY(-10px)' }}>
                  <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[25px] border-t-red-600"></div>
                </div>

                <div className="relative w-80 h-80">
                  <svg
                    className="w-full h-full"
                    style={{
                      transform: `rotate(${rotation}deg)`,
                      transition: phase === 'spinning' ? 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none'
                    }}
                    viewBox="0 0 200 200"
                  >
                    {prizes.map((prize, index) => {
                      const startAngle = (index * 72 - 90) * (Math.PI / 180);
                      const endAngle = ((index + 1) * 72 - 90) * (Math.PI / 180);

                      const x1 = 100 + 100 * Math.cos(startAngle);
                      const y1 = 100 + 100 * Math.sin(startAngle);
                      const x2 = 100 + 100 * Math.cos(endAngle);
                      const y2 = 100 + 100 * Math.sin(endAngle);

                      const textAngle = index * 72 + 36;
                      const textRadius = 65;
                      const textX = 100 + textRadius * Math.cos((textAngle - 90) * (Math.PI / 180));
                      const textY = 100 + textRadius * Math.sin((textAngle - 90) * (Math.PI / 180));

                      return (
                        <g key={index}>
                          <path
                            d={`M 100 100 L ${x1} ${y1} A 100 100 0 0 1 ${x2} ${y2} Z`}
                            fill={prize.color}
                            stroke="white"
                            strokeWidth="2"
                          />
                          <text
                            x={textX}
                            y={textY}
                            fill="white"
                            fontSize="11"
                            fontWeight="bold"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            transform={`rotate(${textAngle}, ${textX}, ${textY})`}
                          >
                            {prize.text}
                          </text>
                        </g>
                      );
                    })}
                    <circle cx="100" cy="100" r="15" fill="white" stroke="#FFE600" strokeWidth="3" />
                  </svg>
                </div>
              </div>

              <button
                onClick={phase === 'lost' ? handleTryAgain : spinWheel}
                disabled={phase === 'spinning'}
                className={`w-full bg-[#FFE600] hover:bg-[#FFD700] text-gray-900 font-bold text-lg py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 ${
                  phase === 'spinning' ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {phase === 'spinning' ? 'Girando...' : phase === 'lost' ? 'Tentar novamente' : 'Girar a Roleta'}
              </button>
            </>
          )}

          {/* WON OVERLAY */}
          {phase === 'won' && (
            <div className="text-center space-y-6 mb-8 animate-fade-in">
              <div className="bg-green-50 border-2 border-green-200 rounded-3xl p-8 space-y-4 relative overflow-hidden">
                <div className="bg-green-100 rounded-full w-20 h-20 mx-auto flex items-center justify-center animate-bounce">
                  <i className="ri-trophy-fill text-5xl text-green-500"></i>
                </div>
                <h2 className="text-2xl font-bold text-green-600">
                  Parabéns, você ganhou um produto grátis! 🎉
                </h2>
                <p className="text-lg text-gray-700">
                  Escolha o produto que você deseja agora!
                </p>
                <div className="flex justify-center gap-2 pt-2">
                  <span className="inline-block w-3 h-3 rounded-full bg-yellow-400 animate-ping"></span>
                  <span className="inline-block w-3 h-3 rounded-full bg-green-400 animate-ping" style={{ animationDelay: '0.2s' }}></span>
                  <span className="inline-block w-3 h-3 rounded-full bg-blue-400 animate-ping" style={{ animationDelay: '0.4s' }}></span>
                </div>
                <p className="text-sm text-gray-500">Redirecionando...</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.5); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-in {
          animation: scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow {
          animation: bounceSlow 1.5s ease-in-out infinite;
        }
        @keyframes confettiFall {
          0% {
            transform: translateY(-20px) rotate(0deg) translateX(0px);
            opacity: 1;
          }
          25% {
            transform: translateY(25vh) rotate(180deg) translateX(var(--sway));
            opacity: 1;
          }
          50% {
            transform: translateY(50vh) rotate(360deg) translateX(calc(var(--sway) * -0.5));
            opacity: 0.9;
          }
          75% {
            transform: translateY(75vh) rotate(540deg) translateX(var(--sway));
            opacity: 0.6;
          }
          100% {
            transform: translateY(105vh) rotate(720deg) translateX(calc(var(--sway) * -1));
            opacity: 0;
          }
        }
        .confetti-piece {
          animation: confettiFall linear forwards;
        }
      `}</style>
    </div>
  );
}
