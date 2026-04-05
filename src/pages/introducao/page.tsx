import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { pixelViewContent, pixelAddToCart } from '@/utils/tiktokPixel';

// ... existing code ...

export default function Introducao() {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({ nome: '', email: '' });
  const [videoEnded, setVideoEnded] = useState(false);
  const scriptInjected = useRef(false);
  const viewFired = useRef(false);

  useEffect(() => {
    if (!viewFired.current) {
      viewFired.current = true;
      pixelViewContent({
        content_type: 'product',
        content_ids: ['mercado-livre-oferta'],
        description: 'VSL - Avalie e Ganhe Mercado Livre',
        value: 159.90,
        currency: 'BRL',
      });
    }
  }, []);

  useEffect(() => {
    if (scriptInjected.current) return;
    scriptInjected.current = true;

    const s = document.createElement('script');
    s.src =
      'https://scripts.converteai.net/8890c0a5-cfcc-441e-8b0d-a048972a16d2/players/69d2ba74af74a42cad3ca926/v4/player.js';
    s.async = true;
    document.head.appendChild(s);

    const handleMessage = (event: MessageEvent) => {
      try {
        const data =
          typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (
          data &&
          (data.event === 'ended' ||
            data.type === 'ended' ||
            data.action === 'ended')
        ) {
          setVideoEnded(true);
        }
      } catch {
        // ignore parse errors
      }
    };

    window.addEventListener('message', handleMessage);

    const pollInterval = setInterval(() => {
      const player = document.getElementById(
        'vid-69d2ba74af74a42cad3ca926'
      ) as HTMLElement & { addEventListener: (e: string, cb: () => void) => void };
      if (player) {
        const tryAttach = () => {
          try {
            player.addEventListener('ended', () => setVideoEnded(true));
            player.addEventListener('video:ended', () => setVideoEnded(true));
            player.addEventListener('finish', () => setVideoEnded(true));
          } catch {
            // ignore
          }
        };
        tryAttach();
        clearInterval(pollInterval);
      }
    }, 500);

    return () => {
      window.removeEventListener('message', handleMessage);
      clearInterval(pollInterval);
    };
  }, []);

  const handleComecar = () => {
    pixelAddToCart({
      content_type: 'product',
      content_ids: ['mercado-livre-oferta'],
      description: 'Clicou em Começar - VSL',
      value: 159.90,
      currency: 'BRL',
      quantity: 1,
    });
    setShowForm(true);
  };

  // ... existing code ...

  const validateForm = () => {
    const newErrors = { nome: '', email: '' };
    let isValid = true;

    if (!nome.trim()) {
      newErrors.nome = 'Por favor, digite seu nome';
      isValid = false;
    }

    if (!email.trim()) {
      newErrors.email = 'Por favor, digite seu e-mail';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Por favor, digite um e-mail válido';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      localStorage.setItem('userName', nome);
      localStorage.setItem('userEmail', email);
      navigate('/quiz');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-8">
            <img
              src="https://i.ibb.co/kVxLVqG6/Logotipo-Mercado-Livre.png"
              alt="Logotipo Mercado Livre"
              className="h-14 object-contain"
            />
          </div>

          {!showForm ? (
            <div className="text-center space-y-6">
              <div className="space-y-3">
                <h1 className="text-3xl font-bold text-gray-900 leading-tight">
                  Avalie e ganhe!
                </h1>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Avalie sua experiência no Mercado Livre e ganhe descontos imperdíveis!
                </p>
              </div>

              <div className="w-full space-y-3">
                <p className="text-base font-semibold text-gray-800">
                  Avalie e ganhe. Assista o vídeo abaixo.
                </p>
                <div
                  className="w-full rounded-2xl overflow-hidden shadow-lg"
                  style={{ position: 'relative' }}
                >
                  <vturb-smartplayer
                    id="vid-69d2ba74af74a42cad3ca926"
                    style={{ display: 'block', margin: '0 auto', width: '100%' }}
                  />
                </div>
              </div>

              <div
                style={{
                  transition: 'opacity 0.5s ease, transform 0.5s ease',
                  opacity: videoEnded ? 1 : 0,
                  transform: videoEnded ? 'translateY(0)' : 'translateY(12px)',
                  pointerEvents: videoEnded ? 'auto' : 'none',
                  height: videoEnded ? 'auto' : '0px',
                  overflow: 'hidden',
                }}
              >
                <button
                  onClick={handleComecar}
                  className="w-full bg-[#FFE600] hover:bg-[#FFD700] text-gray-900 font-bold text-lg py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Começar
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
                Vamos começar!
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-base font-semibold text-gray-800">
                    Qual é o seu nome?
                  </label>
                  <input
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FFE600] focus:outline-none text-base"
                    placeholder="Digite seu nome"
                  />
                  {errors.nome && (
                    <p className="text-red-500 text-sm mt-1">{errors.nome}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-base font-semibold text-gray-800">
                    Qual é o seu e-mail?
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FFE600] focus:outline-none text-base"
                    placeholder="Digite seu e-mail"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#FFE600] hover:bg-[#FFD700] text-gray-900 font-bold text-lg py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 mt-8"
                >
                  Começar
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
