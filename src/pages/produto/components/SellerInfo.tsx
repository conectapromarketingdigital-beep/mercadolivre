
interface SellerInfoProps {
  sellerName: string;
}

export default function SellerInfo({ sellerName }: SellerInfoProps) {
  return (
    <div className="bg-white px-4 py-4 space-y-3">
      <h3 className="text-sm font-semibold text-gray-900">Informações do vendedor</h3>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
          <i className="ri-store-2-fill text-xl text-green-600"></i>
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-800">{sellerName}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <i key={s} className="ri-star-fill text-[10px] text-green-500"></i>
              ))}
            </div>
            <span className="text-[10px] text-gray-500 ml-1">MercadoL\u00edder Platinum</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="text-center bg-gray-50 rounded-lg p-2">
          <p className="text-lg font-bold text-green-600">+10 mil</p>
          <p className="text-[10px] text-gray-500">Vendas</p>
        </div>
        <div className="text-center bg-gray-50 rounded-lg p-2">
          <p className="text-lg font-bold text-green-600">98%</p>
          <p className="text-[10px] text-gray-500">Positivas</p>
        </div>
        <div className="text-center bg-gray-50 rounded-lg p-2">
          <p className="text-lg font-bold text-green-600">24h</p>
          <p className="text-[10px] text-gray-500">Atendimento</p>
        </div>
      </div>
    </div>
  );
}
