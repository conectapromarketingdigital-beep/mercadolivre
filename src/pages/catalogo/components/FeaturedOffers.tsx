
import { useNavigate } from 'react-router-dom';

const featuredPhones = [
  {
    id: 1,
    name: 'Samsung Galaxy S24 Ultra 256GB',
    price: 'R$ 399,90',
    originalPrice: 'R$ 3.999,00',
    discount: '90% OFF',
    installment: '12x R$ 33,33',
    rating: 4.9,
    reviews: 8432,
    sales: '+15 mil vendidos',
    delivery: 'Chegará sexta-feira',
    image: 'https://readdy.ai/api/search-image?query=Samsung%20Galaxy%20S24%20Ultra%20smartphone%20front%20view%20premium%20flagship%20phone%20titanium%20gray%20color%20showing%20large%20screen%20professional%20product%20photography%20isolated%20on%20clean%20white%20background%20high%20quality%20commercial%20shot%20centered%20composition%20studio%20lighting&width=300&height=300&seq=feat-001&orientation=squarish',
  },
  {
    id: 2,
    name: 'iPhone 15 Pro Max 256GB',
    price: 'R$ 499,90',
    originalPrice: 'R$ 4.999,00',
    discount: '90% OFF',
    installment: '12x R$ 41,66',
    rating: 4.9,
    reviews: 12540,
    sales: '+20 mil vendidos',
    delivery: 'Chegará quinta-feira',
    image: 'https://readdy.ai/api/search-image?query=iPhone%2015%20Pro%20Max%20smartphone%20front%20view%20premium%20flagship%20phone%20natural%20titanium%20color%20showing%20dynamic%20island%20screen%20professional%20product%20photography%20isolated%20on%20clean%20white%20background%20high%20quality%20commercial%20shot%20centered%20composition%20studio%20lighting&width=300&height=300&seq=feat-002&orientation=squarish',
  },
];

export default function FeaturedOffers() {
  const navigate = useNavigate();

  return (
    <div className="px-4 py-4">
      <div className="flex items-center gap-2 mb-3">
        <i className="ri-fire-fill text-lg text-orange-500"></i>
        <h2 className="text-base font-bold text-gray-900">Ofertas Imperdíveis</h2>
      </div>
      <div className="space-y-3">
        {featuredPhones.map((phone, index) => (
          <button
            key={phone.id}
            onClick={() => navigate('/produto')}
            className="w-full bg-white rounded-2xl shadow-md overflow-hidden text-left transition-all duration-300 hover:shadow-xl active:scale-[0.98] animate-fade-up"
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            <div className="relative">
              <div className="absolute top-0 left-0 bg-red-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-br-xl z-10 flex items-center gap-1">
                <i className="ri-flashlight-fill text-[10px]"></i>
                OFERTA IMPERDÍVEL
              </div>
              <div className="flex p-3">
                <div className="w-28 h-28 flex-shrink-0 bg-gray-50 rounded-xl flex items-center justify-center p-2">
                  <img
                    src={phone.image}
                    alt={phone.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 pl-3 space-y-1.5 pt-4">
                  <p className="text-xs text-gray-700 leading-tight line-clamp-2 font-medium">{phone.name}</p>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-gray-400 line-through">{phone.originalPrice}</span>
                    <span className="bg-green-100 text-green-700 text-[9px] font-bold px-1.5 py-0.5 rounded">{phone.discount}</span>
                  </div>
                  <p className="text-xl font-semibold text-gray-900">{phone.price}</p>
                  <p className="text-[11px] text-green-600 font-medium">{phone.installment} sem juros</p>
                  <div className="flex items-center gap-1">
                    <i className="ri-truck-line text-[11px] text-green-600"></i>
                    <span className="text-[10px] text-green-600 font-medium">Frete grátis</span>
                    <span className="text-[10px] text-gray-400 ml-1">• {phone.delivery}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="flex items-center">
                      {Array.from({ length: 5 }, (_, i) => (
                        <i key={i} className={`text-[9px] ${i < Math.floor(phone.rating) ? 'ri-star-fill text-blue-500' : 'ri-star-line text-gray-300'}`}></i>
                      ))}
                    </div>
                    <span className="text-[9px] text-gray-400">({phone.reviews})</span>
                    <span className="text-[9px] text-gray-400">• {phone.sales}</span>
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
