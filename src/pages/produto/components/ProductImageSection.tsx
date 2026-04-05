
interface Phone {
  id: number;
  name: string;
  image: string;
  brand: string;
}

interface Props {
  phone: Phone;
  categoria: string;
}

export default function ProductImageSection({ phone }: Props) {
  return (
    <div className="bg-white px-4 py-6">
      <div className="relative bg-gray-50 rounded-2xl overflow-hidden" style={{ height: '280px' }}>
        <img
          src={phone.image}
          alt={phone.name}
          className="w-full h-full object-contain"
        />
        <button className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-white rounded-full shadow-md">
          <i className="ri-heart-line text-lg text-gray-600"></i>
        </button>
      </div>
    </div>
  );
}
