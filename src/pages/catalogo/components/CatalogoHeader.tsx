import { useState, KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { pixelSearch } from '@/utils/tiktokPixel';

// ... existing code ...

interface CatalogoHeaderProps {
  categoria: string;
  onSearch: (query: string) => void;
}

export default function CatalogoHeader({ categoria, onSearch }: CatalogoHeaderProps) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    const trimmed = searchQuery.trim();
    if (trimmed) {
      pixelSearch(trimmed);
    }
    onSearch(trimmed);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="sticky top-0 z-30">
      <div className="bg-[#FFE600] px-4 pt-3 pb-2">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => navigate('/resultado')}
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
            <button className="w-8 h-8 flex items-center justify-center relative">
              <i className="ri-shopping-cart-2-line text-xl text-gray-900"></i>
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Busque por celular, TV, sofá, air fryer e muito mais"
              className="w-full bg-white rounded-full py-2.5 pl-10 pr-4 text-gray-700 border-none outline-none shadow-sm"
              style={{ fontSize: '16px' }}
            />
            <i className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>
          </div>
          <button
            onClick={handleSearch}
            className="flex-shrink-0 bg-[#2D3277] text-white text-sm font-bold px-4 py-2.5 rounded-full shadow-md active:scale-95 transition-transform"
            style={{ fontSize: '14px', minHeight: '44px' }}
          >
            Buscar
          </button>
        </div>
      </div>
    </div>
  );
}
