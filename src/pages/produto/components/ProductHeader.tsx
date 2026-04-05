
import { useNavigate } from 'react-router-dom';

interface ProductHeaderProps {
  categoria: string;
}

export default function ProductHeader({ categoria }: ProductHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-30 bg-[#FFE600]">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          onClick={() => navigate(`/catalogo?categoria=${categoria}`)}
          className="w-8 h-8 flex items-center justify-center"
        >
          <i className="ri-arrow-left-line text-xl text-gray-900"></i>
        </button>
        <img
          src="https://i.ibb.co/kVxLVqG6/Logotipo-Mercado-Livre.png"
          alt="Mercado Livre"
          className="h-6 object-contain"
        />
        <div className="flex items-center gap-3">
          <button className="w-8 h-8 flex items-center justify-center">
            <i className="ri-search-line text-xl text-gray-900"></i>
          </button>
          <button className="w-8 h-8 flex items-center justify-center relative">
            <i className="ri-shopping-cart-2-line text-xl text-gray-900"></i>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
          </button>
        </div>
      </div>
    </div>
  );
}
