import { useNavigate } from 'react-router-dom';

export interface PhoneProduct {
  id: number;
  name: string;
  price: string;
  originalPrice: string;
  discount: string;
  installment: string;
  rating: number;
  reviews: number;
  image: string;
  freeShipping: boolean;
  brand: string;
}

interface Props {
  products: PhoneProduct[];
  categoria: string;
  searchQuery?: string;
  onCategoryChange?: (cat: string) => void;
}

const suggestedCategories = [
  { id: 'phones', name: 'Celulares', icon: 'ri-smartphone-line' },
  { id: 'eletrodomesticos', name: 'Eletrodomésticos', icon: 'ri-fridge-line' },
  { id: 'moveis', name: 'Móveis', icon: 'ri-sofa-line' },
  { id: 'casa', name: 'Casa', icon: 'ri-home-4-line' },
  { id: 'moda', name: 'Moda', icon: 'ri-shirt-line' },
];

export default function ProductGrid({ products, categoria, searchQuery, onCategoryChange }: Props) {
  const navigate = useNavigate();

  if (products.length === 0) {
    return (
      <div className="py-8 flex flex-col items-center text-center px-4">
        <div className="w-16 h-16 flex items-center justify-center bg-gray-100 rounded-full mb-4">
          <i className="ri-search-line text-3xl text-gray-400"></i>
        </div>
        <p className="text-gray-700 font-semibold text-base mb-1">
          Nenhum produto encontrado
        </p>
        <p className="text-gray-500 text-sm mb-6">
          Tente buscar por outra categoria ou produto.
        </p>
        <p className="text-gray-600 text-sm font-semibold mb-3">Sugestões de categorias:</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {suggestedCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                if (onCategoryChange) onCategoryChange(cat.id);
                navigate(`/catalogo?categoria=${cat.id}`);
              }}
              className="flex items-center gap-1.5 px-3 py-2 bg-white rounded-full shadow-sm text-sm font-medium text-gray-700 active:scale-95 transition-transform"
            >
              <i className={`${cat.icon} text-base text-[#2D3277]`}></i>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="py-2">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-gray-900">
          {searchQuery
            ? `${products.length} resultado${products.length !== 1 ? 's' : ''} para "${searchQuery}"`
            : `${products.length} produtos disponíveis`}
        </h2>
        <button className="flex items-center gap-1 text-xs text-blue-600 font-medium py-1 px-2 bg-white rounded-full shadow-sm">
          <i className="ri-sort-desc text-sm"></i>
          Ordenar
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {products.map((product, index) => (
          <button
            key={product.id}
            onClick={() => navigate(`/produto/${product.id}?categoria=${categoria}`)}
            className="bg-white rounded-2xl shadow-sm overflow-hidden text-left transition-all duration-200 active:scale-[0.97] active:shadow-md"
            style={{ animationDelay: `${index * 0.04}s` }}
          >
            {/* Image */}
            <div className="relative w-full bg-gray-50 overflow-hidden" style={{ paddingBottom: '100%' }}>
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-contain p-2"
                loading="lazy"
              />
              <span className="absolute top-2 left-2 bg-green-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
                GRÁTIS
              </span>
            </div>

            {/* Info */}
            <div className="p-2.5 space-y-1">
              <p className="text-[11px] text-gray-700 leading-tight line-clamp-2 min-h-[28px]">
                {product.name}
              </p>
              <p className="text-base font-black text-green-600 leading-tight">GRÁTIS</p>
              <p className="text-[10px] text-gray-500 font-semibold leading-tight">{product.price}</p>
              <p className="text-[9px] text-gray-400 leading-tight">frete + impostos</p>

              {/* Stars */}
              <div className="flex items-center gap-0.5 pt-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <i
                    key={i}
                    className={`text-[9px] ${i < Math.floor(product.rating) ? 'ri-star-fill text-yellow-400' : 'ri-star-line text-gray-300'}`}
                  ></i>
                ))}
                <span className="text-[9px] text-gray-400 ml-0.5">({product.reviews.toLocaleString('pt-BR')})</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
