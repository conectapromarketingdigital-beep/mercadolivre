interface Phone {
  price: string;
  installment: string;
}

interface Props {
  phone: Phone;
}

export default function PixPayment({ phone }: Props) {
  return (
    <div className="bg-white px-4 py-4 space-y-4">
      <h3 className="text-sm font-semibold text-gray-900">Forma de pagamento</h3>

      <div className="bg-teal-50 rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
            <i className="ri-qr-code-line text-2xl text-teal-600"></i>
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-teal-800">Pix</p>
            <p className="text-[11px] text-teal-600">Aprovação imediata</p>
          </div>
          <div className="bg-teal-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
            RECOMENDADO
          </div>
        </div>

        <div className="border-t border-teal-200/50 pt-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-teal-700">Produto</span>
            <span className="text-base font-bold text-green-600">GRÁTIS</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-teal-700">Frete + Impostos</span>
            <span className="text-base font-bold text-teal-800">{phone.price}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-check-double-line text-xs text-teal-600"></i>
            </div>
            <span className="text-[11px] text-teal-600">Pagamento confirmado na hora</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-lock-line text-xs text-teal-600"></i>
            </div>
            <span className="text-[11px] text-teal-600">Transação 100% segura</span>
          </div>
        </div>
      </div>
    </div>
  );
}
