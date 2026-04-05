export interface BrinquedosProduct {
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

export const allBrinquedos: BrinquedosProduct[] = [
  { id: 801, name: 'LEGO Technic 500 Peças', price: 'R$ 159,90', originalPrice: '', discount: 'GRÁTIS', installment: 'Apenas frete + impostos', rating: 4.9, reviews: 8765, image: 'https://readdy.ai/api/search-image?query=LEGO%20Technic%20500%20pieces%20colorful%20building%20blocks%20set%20modern%20design%20car%20model%20professional%20product%20photography%20isolated%20on%20pure%20white%20background%20centered%20composition%20studio%20lighting%20toys%20style&width=250&height=250&seq=brinq-001&orientation=squarish', freeShipping: false, brand: 'lego' },
  { id: 802, name: 'Boneca Interativa Fala e Chora', price: 'R$ 159,90', originalPrice: '', discount: 'GRÁTIS', installment: 'Apenas frete + impostos', rating: 4.7, reviews: 6543, image: 'https://readdy.ai/api/search-image?query=Interactive%20talking%20crying%20baby%20doll%20pink%20color%20modern%20design%20realistic%20features%20professional%20product%20photography%20isolated%20on%20pure%20white%20background%20centered%20composition%20studio%20lighting%20toys%20style&width=250&height=250&seq=brinq-002&orientation=squarish', freeShipping: false, brand: 'boneca' },
  { id: 803, name: 'Carrinho Controle Remoto 4x4', price: 'R$ 159,90', originalPrice: '', discount: 'GRÁTIS', installment: 'Apenas frete + impostos', rating: 4.8, reviews: 9870, image: 'https://readdy.ai/api/search-image?query=4x4%20remote%20control%20car%20red%20color%20modern%20design%20off-road%20tires%20professional%20product%20photography%20isolated%20on%20pure%20white%20background%20centered%20composition%20studio%20lighting%20toys%20style&width=250&height=250&seq=brinq-003&orientation=squarish', freeShipping: false, brand: 'rc' },
  { id: 804, name: 'Quebra-Cabeça 1000 Peças', price: 'R$ 159,90', originalPrice: '', discount: 'GRÁTIS', installment: 'Apenas frete + impostos', rating: 4.6, reviews: 4321, image: 'https://readdy.ai/api/search-image?query=1000%20piece%20jigsaw%20puzzle%20colorful%20landscape%20design%20modern%20packaging%20professional%20product%20photography%20isolated%20on%20pure%20white%20background%20centered%20composition%20studio%20lighting%20toys%20style&width=250&height=250&seq=brinq-004&orientation=squarish', freeShipping: false, brand: 'educativo' },
  { id: 805, name: 'Drone Infantil com Câmera HD', price: 'R$ 159,90', originalPrice: '', discount: 'GRÁTIS', installment: 'Apenas frete + impostos', rating: 4.7, reviews: 5678, image: 'https://readdy.ai/api/search-image?query=Kids%20HD%20camera%20drone%20orange%20color%20modern%20design%20easy%20to%20fly%20beginner%20professional%20product%20photography%20isolated%20on%20pure%20white%20background%20centered%20composition%20studio%20lighting%20toys%20style&width=250&height=250&seq=brinq-005&orientation=squarish', freeShipping: false, brand: 'drone' },
  { id: 806, name: 'Pista Hot Wheels Looping 360', price: 'R$ 159,90', originalPrice: '', discount: 'GRÁTIS', installment: 'Apenas frete + impostos', rating: 4.8, reviews: 7654, image: 'https://readdy.ai/api/search-image?query=Hot%20Wheels%20360%20loop%20track%20set%20orange%20color%20modern%20design%20with%20cars%20professional%20product%20photography%20isolated%20on%20pure%20white%20background%20centered%20composition%20studio%20lighting%20toys%20style&width=250&height=250&seq=brinq-006&orientation=squarish', freeShipping: false, brand: 'hotwheels' },
  { id: 807, name: 'Jogo Tabuleiro Família Divertido', price: 'R$ 159,90', originalPrice: '', discount: 'GRÁTIS', installment: 'Apenas frete + impostos', rating: 4.7, reviews: 3456, image: 'https://readdy.ai/api/search-image?query=Family%20board%20game%20colorful%20design%20fun%20for%20all%20ages%20modern%20packaging%20professional%20product%20photography%20isolated%20on%20pure%20white%20background%20centered%20composition%20studio%20lighting%20toys%20style&width=250&height=250&seq=brinq-007&orientation=squarish', freeShipping: false, brand: 'jogo' },
  { id: 808, name: 'Pelúcia Urso Gigante 80cm', price: 'R$ 159,90', originalPrice: '', discount: 'GRÁTIS', installment: 'Apenas frete + impostos', rating: 4.9, reviews: 11230, image: 'https://readdy.ai/api/search-image?query=Giant%2080cm%20teddy%20bear%20plush%20toy%20brown%20color%20soft%20fluffy%20modern%20design%20professional%20product%20photography%20isolated%20on%20pure%20white%20background%20centered%20composition%20studio%20lighting%20toys%20style&width=250&height=250&seq=brinq-008&orientation=squarish', freeShipping: false, brand: 'pelucia' },
];
