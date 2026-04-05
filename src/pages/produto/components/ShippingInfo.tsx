
import { useMemo } from 'react';

function getDeliveryDates(): { startDate: string; endDate: string } {
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() + 2);
  const end = new Date(now);
  end.setDate(now.getDate() + 3);

  const months = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
  ];

  const weekdays = [
    'domingo', 'segunda-feira', 'terça-feira', 'quarta-feira',
    'quinta-feira', 'sexta-feira', 'sábado'
  ];

  const formatDate = (d: Date) => {
    const day = d.getDate();
    const month = months[d.getMonth()];
    return `${day} de ${month}`;
  };

  const getWeekday = (d: Date) => weekdays[d.getDay()];

  return {
    startDate: `${getWeekday(start)}, ${formatDate(start)}`,
    endDate: `${getWeekday(end)}, ${formatDate(end)}`,
  };
}

export default function ShippingInfo() {
  const { startDate, endDate } = useMemo(() => getDeliveryDates(), []);

  return (
    <div className="bg-white px-4 py-4 space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 flex items-center justify-center">
          <i className="ri-truck-line text-xl text-green-600"></i>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-green-600">Chegará grátis</span>
          </div>
          <p className="text-[11px] text-gray-600">
            Entre <span className="font-medium text-gray-800">{startDate}</span> e <span className="font-medium text-gray-800">{endDate}</span>
          </p>
        </div>
        <i className="ri-arrow-right-s-line text-gray-400"></i>
      </div>

      <div className="border-t border-gray-100 pt-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center">
            <i className="ri-map-pin-line text-xl text-gray-600"></i>
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-700">Enviar para todo o Brasil</p>
            <p className="text-[11px] text-blue-500">Calcular prazo de entrega</p>
          </div>
          <i className="ri-arrow-right-s-line text-gray-400"></i>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center">
            <i className="ri-refresh-line text-xl text-gray-600"></i>
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-700">Devolução grátis</p>
            <p className="text-[11px] text-gray-500">Você tem 30 dias a partir do recebimento</p>
          </div>
          <i className="ri-arrow-right-s-line text-gray-400"></i>
        </div>
      </div>
    </div>
  );
}
