import { useNavigate, useParams } from 'react-router-dom';
import { pixelAddToCart } from '@/utils/tiktokPixel';

interface BuyButtonProps {
  categoria: string;
  productName?: string;
  productPrice?: string;
}

export default function BuyButton({ categoria, productName, productPrice }: BuyButtonProps) {
  const navigate = useNavigate();
  const { id } = useParams();

  const handleBuyNow = () => {
    const priceNum = productPrice
      ? parseFloat(productPrice.replace('R$ ', '').replace(',', '.'))
      : 0;

    pixelAddToCart({
      content_type: 'product',
      content_ids: [String(id ?? '')],
      description: productName ?? 'Produto Mercado Livre',
      value: priceNum,
      currency: 'BRL',
      quantity: 1,
    });

    navigate(`/checkout?id=${id}&categoria=${categoria}`);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 z-50">
      <button
        onClick={handleBuyNow}
        className="w-full bg-blue-600 text-white py-3.5 rounded-lg font-semibold text-base shadow-lg active:scale-98 transition-transform"
      >
        Comprar agora
      </button>
    </div>
  );
}
