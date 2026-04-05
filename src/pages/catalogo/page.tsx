import { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import CatalogoHeader from './components/CatalogoHeader';
import CategoryFilters from './components/CategoryFilters';
import ProductGrid from './components/ProductGrid';
import { allPhones } from '../../mocks/catalogoPhones';
import { allModa } from '../../mocks/catalogoModa';
import { allCasa } from '../../mocks/catalogoCasa';
import { allMoveis } from '../../mocks/catalogoMoveis';
import { allEletronicos } from '../../mocks/catalogoEletronicos';
import { allEletrodomesticos } from '../../mocks/catalogoEletrodomesticos';
import { allInformatica } from '../../mocks/catalogoInformatica';
import { allCozinha } from '../../mocks/catalogoCozinha';
import { allBeleza } from '../../mocks/catalogoBeleza';
import { allEsportes } from '../../mocks/catalogoEsportes';
import { allAcessorios } from '../../mocks/catalogoAcessorios';
import { allAudio } from '../../mocks/catalogoAudio';
import { allBrinquedos } from '../../mocks/catalogoBrinquedos';
import type { PhoneProduct } from './components/ProductGrid';

interface Notification {
  id: number;
  text: string;
}

const firstNames = ['Gabriel', 'Ana', 'Carlos', 'Fernanda', 'Lucas', 'Mariana', 'Pedro', 'Juliana', 'Rafael', 'Camila', 'Bruno', 'Larissa', 'Diego', 'Beatriz', 'Thiago', 'Amanda', 'Felipe', 'Isabela', 'Rodrigo', 'Natalia'];
const cities = ['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Curitiba', 'Salvador', 'Fortaleza', 'Manaus', 'Recife', 'Porto Alegre', 'Goiânia', 'Belém', 'Florianópolis', 'Campinas', 'Natal', 'Maceió'];

const productNamesByCategory: Record<string, string[]> = {
  phones: ['Samsung Galaxy S24', 'iPhone 15 Pro', 'Motorola Edge 50', 'Xiaomi 14 Ultra', 'Samsung Galaxy A55'],
  moda: ['Jaqueta Jeans Premium', 'Tênis Esportivo', 'Blazer Feminino', 'Conjunto Fitness', 'Vestido Longo'],
  casa: ['Luminária LED', 'Tapete Felpudo', 'Espelho Dourado', 'Difusor Aromas', 'Almofadas Kit'],
  moveis: ['Sofá Retrátil', 'Poltrona Veludo', 'Cadeira Gamer', 'Mesa de Vidro', 'Rack TV'],
  eletronicos: ['Smart TV 55"', 'Notebook i7', 'Fone Bluetooth', 'Smartwatch', 'Air Fryer 5L'],
  eletrodomesticos: ['Air Fryer Digital', 'Geladeira Frost Free', 'Máquina de Lavar', 'Cafeteira Expresso', 'Fogão 5 Bocas'],
  informatica: ['Notebook Gamer', 'Monitor 27"', 'Teclado Mecânico', 'Mouse Gamer', 'SSD 1TB'],
  cozinha: ['Jogo de Panelas', 'Copo Térmico Stanley', 'Jogo de Pratos', 'Garrafa Térmica', 'Frigideira'],
  beleza: ['Secador 2400W', 'Prancha Titanium', 'Escova Rotativa', 'Perfume Importado', 'Kit Skincare'],
  esportes: ['Bicicleta Ergométrica', 'Kit Halteres', 'Tênis Running', 'Tapete Yoga', 'Corda Speed'],
  acessorios: ['Relógio Automático', 'Óculos Polarizado', 'Mochila Couro', 'Smartband Fitness', 'Mala de Viagem'],
  audio: ['Fone ANC Premium', 'Caixa Som 60W', 'Earbuds TWS', 'Smart TV 65"', 'Soundbar 300W'],
  brinquedos: ['LEGO Technic', 'Carrinho RC 4x4', 'Drone com Câmera', 'Pelúcia Gigante', 'Pista Hot Wheels'],
};

// Keywords map for better search matching
const categoryKeywords: Record<string, string[]> = {
  phones: ['celular', 'smartphone', 'iphone', 'samsung', 'motorola', 'xiaomi', 'android', 'galaxy', 'moto', 'redmi', 'poco', 'realme', 'flip', 'razr', 'telefone', 'celulares'],
  eletrodomesticos: ['eletrodomestico', 'eletrodoméstico', 'air fryer', 'airfryer', 'geladeira', 'microondas', 'micro-ondas', 'lavadora', 'maquina de lavar', 'máquina de lavar', 'liquidificador', 'cafeteira', 'ventilador', 'fogão', 'fogao', 'forno'],
  moveis: ['movel', 'móvel', 'moveis', 'móveis', 'sofa', 'sofá', 'cadeira', 'mesa', 'armario', 'armário', 'rack', 'guarda-roupa', 'estante', 'painel', 'poltrona', 'cama', 'colchao', 'colchão'],
  casa: ['casa', 'copo', 'termico', 'térmico', 'espelho', 'jogo de cama', 'toalha', 'tapete', 'panela', 'organizador', 'decoracao', 'decoração', 'almofada', 'luminaria', 'luminária'],
  moda: ['moda', 'roupa', 'camisa', 'camiseta', 'calca', 'calça', 'tenis', 'tênis', 'bolsa', 'relogio', 'relógio', 'bone', 'boné', 'jaqueta', 'vestido', 'blusa', 'sapato', 'sandalia', 'sandália'],
  eletronicos: ['eletronico', 'eletrônico', 'tv', 'televisao', 'televisão', 'notebook', 'fone', 'smartwatch', 'tablet', 'impressora', 'monitor', 'computador'],
  informatica: ['informatica', 'informática', 'notebook', 'computador', 'monitor', 'teclado', 'mouse', 'tablet', 'impressora', 'ssd', 'hd', 'memoria', 'memória', 'processador', 'placa'],
  cozinha: ['cozinha', 'prato', 'talher', 'pote', 'garrafa', 'stanley', 'frigideira', 'assadeira', 'panela', 'copo', 'caneca', 'xicara', 'xícara'],
  beleza: ['beleza', 'secador', 'prancha', 'escova', 'perfume', 'skincare', 'maquiagem', 'creme', 'shampoo', 'condicionador', 'hidratante'],
  esportes: ['esporte', 'fitness', 'academia', 'bicicleta', 'haltere', 'yoga', 'corrida', 'futebol', 'natacao', 'natação', 'musculacao', 'musculação'],
  acessorios: ['acessorio', 'acessório', 'relogio', 'relógio', 'oculos', 'óculos', 'mochila', 'mala', 'carteira', 'cinto', 'smartband'],
  audio: ['audio', 'áudio', 'fone', 'headphone', 'caixa de som', 'soundbar', 'earbuds', 'musica', 'música', 'som', 'speaker'],
  brinquedos: ['brinquedo', 'lego', 'carrinho', 'drone', 'pelucia', 'pelúcia', 'boneca', 'jogo', 'puzzle', 'hot wheels'],
};

const allProductsMap: Record<string, PhoneProduct[]> = {
  phones: allPhones,
  moda: allModa,
  casa: allCasa,
  moveis: allMoveis,
  eletronicos: allEletronicos,
  eletrodomesticos: allEletrodomesticos,
  informatica: allInformatica,
  cozinha: allCozinha,
  beleza: allBeleza,
  esportes: allEsportes,
  acessorios: allAcessorios,
  audio: allAudio,
  brinquedos: allBrinquedos,
};

const categoryTitles: Record<string, string> = {
  phones: 'Celulares e Smartphones',
  moda: 'Moda & Acessórios',
  casa: 'Casa & Decoração',
  moveis: 'Móveis',
  eletronicos: 'Eletrônicos',
  eletrodomesticos: 'Eletrodomésticos',
  informatica: 'Informática',
  cozinha: 'Cozinha & Utilidades',
  beleza: 'Beleza & Cuidados',
  esportes: 'Esportes & Fitness',
  acessorios: 'Acessórios',
  audio: 'Áudio e Vídeo',
  brinquedos: 'Brinquedos',
};

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateNotification(categoria: string): string {
  const name = getRandomItem(firstNames);
  const city = getRandomItem(cities);
  const products = productNamesByCategory[categoria] || productNamesByCategory.phones;
  const product = getRandomItem(products);
  return `${name} de ${city} acabou de adquirir o ${product} gratuitamente!`;
}

function searchProducts(query: string): { products: PhoneProduct[]; bestCategory: string } {
  const q = query.toLowerCase().trim();
  if (!q) return { products: [], bestCategory: 'phones' };

  const scored: Array<{ product: PhoneProduct; score: number; category: string }> = [];

  Object.entries(allProductsMap).forEach(([catId, products]) => {
    const catKeywords = categoryKeywords[catId] || [];
    const catTitle = categoryTitles[catId]?.toLowerCase() || '';

    products.forEach((product) => {
      let score = 0;
      const nameLower = product.name.toLowerCase();
      const brandLower = (product.brand || '').toLowerCase();

      // Exact name match
      if (nameLower.includes(q)) score += 10;
      // Brand match
      if (brandLower.includes(q)) score += 8;
      // Category title match
      if (catTitle.includes(q)) score += 6;
      // Keyword match
      catKeywords.forEach((kw) => {
        if (kw.includes(q) || q.includes(kw)) score += 4;
      });
      // Partial word match in name
      const words = q.split(' ');
      words.forEach((word) => {
        if (word.length >= 3 && nameLower.includes(word)) score += 3;
        if (word.length >= 3 && brandLower.includes(word)) score += 2;
      });

      if (score > 0) {
        scored.push({ product, score, category: catId });
      }
    });
  });

  scored.sort((a, b) => b.score - a.score);

  // Find the most represented category
  const catCount: Record<string, number> = {};
  scored.forEach(({ category }) => {
    catCount[category] = (catCount[category] || 0) + 1;
  });
  const bestCategory = Object.entries(catCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'phones';

  return {
    products: scored.map((s) => s.product),
    bestCategory,
  };
}

export default function Catalogo() {
  const [searchParams] = useSearchParams();
  const categoriaParam = searchParams.get('categoria') || 'phones';
  const [selectedCategory, setSelectedCategory] = useState(categoriaParam);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [activeSearch, setActiveSearch] = useState('');
  const [searchResults, setSearchResults] = useState<PhoneProduct[] | null>(null);
  const [searchCategory, setSearchCategory] = useState('phones');
  const notifIdRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedCategory(categoriaParam);
    // Clear search when category changes via URL
    setActiveSearch('');
    setSearchResults(null);
  }, [categoriaParam]);

  useEffect(() => {
    const scheduleNext = () => {
      const delay = 60000 + Math.random() * 60000;
      timerRef.current = setTimeout(() => {
        notifIdRef.current += 1;
        const id = notifIdRef.current;
        setNotification({ id, text: generateNotification(selectedCategory) });
        setTimeout(() => {
          setNotification((prev) => (prev?.id === id ? null : prev));
        }, 5000);
        scheduleNext();
      }, delay);
    };

    timerRef.current = setTimeout(() => {
      notifIdRef.current += 1;
      const id = notifIdRef.current;
      setNotification({ id, text: generateNotification(selectedCategory) });
      setTimeout(() => {
        setNotification((prev) => (prev?.id === id ? null : prev));
      }, 5000);
      scheduleNext();
    }, 8000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [selectedCategory]);

  const handleSearch = useCallback((query: string) => {
    if (!query) {
      // No query — clear search and scroll to catalog
      setActiveSearch('');
      setSearchResults(null);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
      return;
    }

    const { products, bestCategory } = searchProducts(query);
    setActiveSearch(query);
    setSearchResults(products);
    setSearchCategory(bestCategory);

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }, []);

  const getProducts = () => {
    switch (selectedCategory) {
      case 'moda': return allModa;
      case 'casa': return allCasa;
      case 'moveis': return allMoveis;
      case 'eletronicos': return allEletronicos;
      case 'eletrodomesticos': return allEletrodomesticos;
      case 'informatica': return allInformatica;
      case 'cozinha': return allCozinha;
      case 'beleza': return allBeleza;
      case 'esportes': return allEsportes;
      case 'acessorios': return allAcessorios;
      case 'audio': return allAudio;
      case 'brinquedos': return allBrinquedos;
      case 'phones':
      default: return allPhones;
    }
  };

  const isSearchActive = activeSearch.length > 0;
  const displayProducts = isSearchActive ? (searchResults || []) : getProducts();
  const displayCategory = isSearchActive ? searchCategory : selectedCategory;
  const categoryTitle = categoryTitles[selectedCategory] || 'Produtos';

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      <CatalogoHeader categoria={selectedCategory} onSearch={handleSearch} />

      {/* Purchase notification toast */}
      {notification && (
        <div
          key={notification.id}
          className="fixed bottom-6 left-3 right-3 z-50 animate-slide-up"
          style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 16px)' }}
        >
          <div className="bg-gray-900/90 backdrop-blur-sm text-white rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl">
            <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-green-500 rounded-full">
              <i className="ri-shopping-bag-fill text-sm text-white"></i>
            </div>
            <p className="text-[12px] leading-snug flex-1">{notification.text}</p>
            <button
              onClick={() => setNotification(null)}
              className="w-6 h-6 flex items-center justify-center flex-shrink-0 opacity-60 active:opacity-100"
            >
              <i className="ri-close-line text-sm"></i>
            </button>
          </div>
        </div>
      )}

      <div className="pt-[104px] px-3">
        {/* Banner GRÁTIS */}
        <div className="bg-gradient-to-r from-[#FFE600] to-yellow-400 rounded-2xl p-4 mb-3 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-[#2D3277] mb-0.5">GRÁTIS</h2>
              <p className="text-sm font-semibold text-[#2D3277]">{categoryTitle}</p>
              <p className="text-xs text-[#2D3277]/70 mt-0.5">Pague apenas frete + impostos: R$ 159,90</p>
            </div>
            <div className="bg-white rounded-full p-3 shadow-sm">
              <i className="ri-gift-fill text-3xl text-green-500"></i>
            </div>
          </div>
        </div>

        {/* Search active banner */}
        {isSearchActive && (
          <div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-xl px-3 py-2 mb-3">
            <div className="flex items-center gap-2">
              <i className="ri-search-line text-blue-500 text-sm"></i>
              <span className="text-sm text-blue-700 font-medium">
                Resultados para: <strong>&quot;{activeSearch}&quot;</strong>
              </span>
            </div>
            <button
              onClick={() => { setActiveSearch(''); setSearchResults(null); }}
              className="w-6 h-6 flex items-center justify-center text-blue-400 active:text-blue-700"
            >
              <i className="ri-close-line text-base"></i>
            </button>
          </div>
        )}

        {!isSearchActive && (
          <CategoryFilters
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        )}

        <div ref={resultsRef}>
          <ProductGrid
            products={displayProducts}
            categoria={displayCategory}
            searchQuery={isSearchActive ? activeSearch : undefined}
            onCategoryChange={(cat) => {
              setActiveSearch('');
              setSearchResults(null);
              setSelectedCategory(cat);
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slideUp 0.4s ease-out forwards;
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
