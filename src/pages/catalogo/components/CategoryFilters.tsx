import { useNavigate } from 'react-router-dom';

interface CategoryFiltersProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: 'phones', name: 'Celulares', icon: 'ri-smartphone-line' },
  { id: 'eletrodomesticos', name: 'Eletrodomésticos', icon: 'ri-fridge-line' },
  { id: 'moveis', name: 'Móveis', icon: 'ri-sofa-line' },
  { id: 'casa', name: 'Casa', icon: 'ri-home-4-line' },
  { id: 'moda', name: 'Moda', icon: 'ri-shirt-line' },
  { id: 'eletronicos', name: 'Eletrônicos', icon: 'ri-tv-line' },
  { id: 'informatica', name: 'Informática', icon: 'ri-computer-line' },
  { id: 'cozinha', name: 'Cozinha', icon: 'ri-restaurant-line' },
  { id: 'beleza', name: 'Beleza', icon: 'ri-scissors-line' },
  { id: 'esportes', name: 'Esportes', icon: 'ri-run-line' },
  { id: 'acessorios', name: 'Acessórios', icon: 'ri-handbag-line' },
  { id: 'audio', name: 'Áudio e Vídeo', icon: 'ri-headphone-line' },
  { id: 'brinquedos', name: 'Brinquedos', icon: 'ri-gamepad-line' },
];

export default function CategoryFilters({ selectedCategory, onCategoryChange }: CategoryFiltersProps) {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryId: string) => {
    onCategoryChange(categoryId);
    navigate(`/catalogo?categoria=${categoryId}`);
  };

  return (
    <div className="mb-4 -mx-4 px-4 overflow-x-auto scrollbar-hide">
      <div className="flex gap-2 pb-2" style={{ width: 'max-content' }}>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full whitespace-nowrap transition-all text-sm font-medium ${
              selectedCategory === category.id
                ? 'bg-[#2D3277] text-white shadow-lg'
                : 'bg-white text-gray-700 shadow-sm'
            }`}
          >
            <i className={`${category.icon} text-base`}></i>
            <span>{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
