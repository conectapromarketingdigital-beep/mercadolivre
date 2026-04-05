import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { pixelViewContent, pixelAddToCart } from '@/utils/tiktokPixel';

export default function Resultado() {
  const navigate = useNavigate();
  const viewFired = useRef(false);

  useEffect(() => {
    if (!viewFired.current) {
      viewFired.current = true;
      pixelViewContent({
        content_type: 'product',
        content_ids: ['mercado-livre-oferta'],
        description: 'Página de Resultado - Oferta Liberada',
        value: 159.90,
        currency: 'BRL',
      });
    }
  }, []);

  const handleGarantir = () => {
    pixelAddToCart({
      content_type: 'product',
      content_ids: ['mercado-livre-oferta'],
      description: 'Clicou em Garantir agora',
      value: 159.90,
      currency: 'BRL',
      quantity: 1,
    });
    navigate('/catalogo?categoria=phones');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="https://i.ibb.co/kVxLVqG6/Logotipo-Mercado-Livre.png"
            alt="Logotipo Mercado Livre"
            className="h-8 object-contain"
          />
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* Header banner */}
          <div className="bg-gradient-to-r from-[#FFE600] to-yellow-300 px-6 py-6 text-center">
            <div className="w-16 h-16 bg-white rounded-full mx-auto flex items-center justify-center mb-3 shadow-md">
              <i className="ri-gift-fill text-4xl text-green-500"></i>
            </div>
            <h1 className="text-xl font-black text-gray-900 leading-snug">
              Parabéns! Sua oferta promocional foi liberada! 🎉
            </h1>
          </div>

          {/* Body */}
          <div className="px-6 py-7 flex flex-col items-center gap-5">
            <p className="text-center text-gray-700 text-base leading-relaxed">
              Finalize agora pagando apenas{' '}
              <span className="font-black text-gray-900">R$ 159,90</span>{' '}
              referentes a frete e impostos.
            </p>

            <button
              onClick={handleGarantir}
              className="w-full bg-green-500 text-white text-lg font-black py-4 rounded-2xl shadow-lg active:scale-[0.97] transition-transform"
              style={{ minHeight: '56px' }}
            >
              Garantir agora
            </button>

            <p className="text-xs text-gray-400 text-center">
              Oferta por tempo limitado. Estoque sujeito à disponibilidade.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
