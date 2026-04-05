interface Phone {
  id: number;
  name: string;
  price: string;
  originalPrice: string;
  discount: string;
  installment: string;
  rating: number;
  reviews: number;
  brand: string;
}

interface Props {
  phone: Phone;
  specs: string[];
}

function getSalesCount(reviews: number): string {
  if (reviews > 5000) return '+100 mil adquiridos';
  if (reviews > 2000) return '+50 mil adquiridos';
  if (reviews > 1000) return '+10 mil adquiridos';
  return '+5 mil adquiridos';
}

export default function ProductDetails({ phone, specs }: Props) {
  const salesCount = getSalesCount(phone.reviews);

  return (
    <div className="bg-white px-4 py-4 space-y-4">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[11px] text-gray-500">Novo</span>
        <span className="text-[11px] text-gray-300">|</span>
        <span className="text-[11px] text-green-600 font-medium">{salesCount}</span>
        <span className="text-[11px] text-gray-300">|</span>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }, (_, i) => (
            <i
              key={i}
              className={`text-[11px] ${
                i < Math.floor(phone.rating)
                  ? 'ri-star-fill text-amber-400'
                  : i < phone.rating
                  ? 'ri-star-half-fill text-amber-400'
                  : 'ri-star-line text-gray-300'
              }`}
            ></i>
          ))}
          <span className="text-[11px] text-blue-500 ml-1">({phone.reviews.toLocaleString('pt-BR')})</span>
        </div>
      </div>

      <h1 className="text-[15px] font-normal text-gray-800 leading-snug">
        {phone.name}
      </h1>

      <div className="flex items-center gap-2">
        <span className="bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
          GRÁTIS
        </span>
        <span className="bg-amber-100 text-amber-700 text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
          <i className="ri-fire-fill text-[10px]"></i>
          MAIS ADQUIRIDO
        </span>
      </div>

      {/* Price block — product is FREE, user pays only shipping + taxes */}
      <div className="space-y-1 bg-green-50 rounded-xl p-3">
        <p className="text-2xl font-bold text-green-600">GRÁTIS</p>
        <p className="text-sm text-gray-700 font-medium">
          Você paga apenas frete + impostos
        </p>
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-[11px] text-gray-500">Taxa de entrega e impostos:</span>
          <span className="text-base font-bold text-gray-900">{phone.price}</span>
        </div>
        <div className="flex items-center gap-1.5 mt-1">
          <div className="w-5 h-5 flex items-center justify-center">
            <i className="ri-qr-code-line text-sm text-teal-600"></i>
          </div>
          <span className="text-sm text-teal-600 font-medium">no Pix</span>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-blue-50 rounded-xl p-3">
        <div className="w-8 h-8 flex items-center justify-center">
          <i className="ri-shield-check-fill text-xl text-blue-500"></i>
        </div>
        <div>
          <p className="text-[11px] text-blue-700 font-semibold">Compra Garantida</p>
          <p className="text-[10px] text-blue-500">Receba o produto ou devolvemos o dinheiro</p>
        </div>
      </div>

      <div className="space-y-2.5">
        <h3 className="text-sm font-semibold text-gray-900">Especificações</h3>
        <div className="space-y-2">
          {specs.map((spec, idx) => (
            <div key={idx} className="flex items-center gap-2.5">
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-check-line text-sm text-green-500"></i>
              </div>
              <span className="text-[12px] text-gray-600">{spec}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
