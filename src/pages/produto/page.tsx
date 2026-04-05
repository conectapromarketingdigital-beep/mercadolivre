import { useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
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
import ProductHeader from './components/ProductHeader';
import ProductImageSection from './components/ProductImageSection';
import ProductDetails from './components/ProductDetails';
import PixPayment from './components/PixPayment';
import ShippingInfo from './components/ShippingInfo';
import SellerInfo from './components/SellerInfo';
import BuyButton from './components/BuyButton';
import { pixelViewContent } from '@/utils/tiktokPixel';

type AnyProduct = {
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
};

const catalogMap: Record<string, AnyProduct[]> = {
  phones: allPhones as AnyProduct[],
  moda: allModa as AnyProduct[],
  casa: allCasa as AnyProduct[],
  moveis: allMoveis as AnyProduct[],
  eletronicos: allEletronicos as AnyProduct[],
  eletrodomesticos: allEletrodomesticos as AnyProduct[],
  informatica: allInformatica as AnyProduct[],
  cozinha: allCozinha as AnyProduct[],
  beleza: allBeleza as AnyProduct[],
  esportes: allEsportes as AnyProduct[],
  acessorios: allAcessorios as AnyProduct[],
  audio: allAudio as AnyProduct[],
  brinquedos: allBrinquedos as AnyProduct[],
};

const specsMapByCategory: Record<string, Record<string, string[]>> = {
  phones: {
    samsung: ['Tela Super AMOLED 6.5"', 'Câmera Tripla 50MP + 8MP + 2MP', 'Bateria 5000mAh', 'Processador Exynos 1330', 'Android 14 com One UI 6.1'],
    apple: ['Tela Super Retina XDR 6.1"', 'Câmera Dupla 48MP + 12MP', 'Chip A16 Bionic', 'Face ID', 'iOS 17'],
    motorola: ['Tela pOLED 6.55"', 'Câmera Tripla 50MP + 8MP + 2MP', 'Bateria 5000mAh', 'Processador Snapdragon 695', 'Android 14 com My UX'],
    xiaomi: ['Tela AMOLED 6.67" 120Hz', 'Câmera Tripla 108MP + 8MP + 2MP', 'Bateria 5100mAh', 'Processador Snapdragon 7s Gen 2', 'Android 14 com MIUI 15'],
  },
  moda: {
    feminino: ['Material premium de alta qualidade', 'Modelagem moderna e confortável', 'Disponível em vários tamanhos (P ao GG)', 'Tecido resistente e durável', 'Fácil de lavar e manter'],
    masculino: ['Corte slim moderno', 'Tecido 100% algodão', 'Disponível em vários tamanhos (P ao GG)', 'Costuras reforçadas', 'Conforto para o dia a dia'],
  },
  casa: {
    decoracao: ['Material de alta qualidade', 'Design moderno e elegante', 'Fácil instalação', 'Acabamento premium', 'Combina com diversos ambientes'],
    iluminacao: ['LED de alta eficiência', 'Baixo consumo de energia', 'Luz quente e aconchegante', 'Design contemporâneo', 'Vida útil de 50.000 horas'],
    cama: ['Tecido 100% algodão', 'Alta maciez e conforto', 'Fácil de lavar', 'Cores resistentes', 'Acabamento premium'],
    banho: ['Material absorvente', 'Secagem rápida', 'Antialérgico', 'Toque macio', 'Alta durabilidade'],
    organizacao: ['Material resistente', 'Fácil montagem', 'Design funcional', 'Otimiza espaços', 'Acabamento moderno'],
    cozinha: ['Material de alta qualidade', 'Fácil limpeza', 'Design elegante', 'Resistente ao calor', 'Acabamento premium'],
  },
  moveis: {
    sala: ['Estrutura em madeira maciça', 'Estofamento de alta densidade', 'Design moderno e elegante', 'Fácil montagem', 'Garantia de 12 meses'],
    jantar: ['Madeira de reflorestamento', 'Acabamento laqueado', 'Resistente a riscos', 'Design contemporâneo', 'Suporta até 150kg por assento'],
    quarto: ['MDF de alta qualidade', 'Corredores metálicos', 'Acabamento em BP', 'Fácil montagem', 'Garantia de 12 meses'],
    escritorio: ['Design ergonômico', 'Ajuste de altura', 'Material resistente', 'Gavetas com chave', 'Acabamento premium'],
  },
  eletronicos: {
    tv: ['Resolução 4K Ultra HD', 'Smart TV com Wi-Fi integrado', 'HDR10+ e Dolby Vision', 'Processador Quad Core', 'Sistema operacional atualizável'],
    informatica: ['Processador de última geração', 'Memória RAM de alta velocidade', 'Armazenamento SSD rápido', 'Conectividade Wi-Fi 6', 'Design leve e portátil'],
    audio: ['Cancelamento de ruído ativo', 'Bluetooth 5.3', 'Bateria de longa duração', 'Driver de alta fidelidade', 'Confortável para uso prolongado'],
    wearable: ['Monitor cardíaco contínuo', 'GPS integrado', 'Resistência à água IP68', 'Bateria de 7 dias', 'Compatível com Android e iOS'],
    foto: ['Sensor de alta resolução', 'Gravação em 4K', 'Estabilização de imagem', 'Conexão Wi-Fi e Bluetooth', 'Bateria de longa duração'],
    games: ['Armazenamento de alta capacidade', 'Gráficos de última geração', 'Retrocompatibilidade', 'Controles sem fio', 'Serviço online integrado'],
    climatizacao: ['Tecnologia Inverter', 'Baixo consumo de energia', 'Controle remoto', 'Filtro antibactéria', 'Modo silencioso'],
    eletrodomestico: ['Design moderno e compacto', 'Fácil de usar e limpar', 'Baixo consumo de energia', 'Múltiplas funções', 'Garantia de 12 meses'],
  },
  eletrodomesticos: {
    cozinha: ['Tecnologia avançada de cozimento', 'Fácil de limpar', 'Múltiplas funções', 'Baixo consumo de energia', 'Garantia de 12 meses'],
    lavanderia: ['Programa de lavagem inteligente', 'Baixo consumo de água', 'Tecnologia Inverter', 'Silencioso e eficiente', 'Garantia de 12 meses'],
    climatizacao: ['Tecnologia Inverter', 'Baixo consumo de energia', 'Controle remoto', 'Filtro antibactéria', 'Modo silencioso'],
    limpeza: ['Alta potência de sucção', 'Filtro HEPA', 'Leve e fácil de manusear', 'Cabo longo', 'Garantia de 12 meses'],
  },
  informatica: {
    notebook: ['Processador de última geração', 'Tela Full HD IPS', 'SSD de alta velocidade', 'Bateria de longa duração', 'Design ultrafino'],
    monitor: ['Painel IPS de alta qualidade', 'Taxa de atualização 165Hz', 'Tempo de resposta 1ms', 'Compatível com G-Sync/FreeSync', 'Ajuste de altura e inclinação'],
    periferico: ['Conexão sem fio estável', 'Design ergonômico', 'Bateria de longa duração', 'Compatível com todos os sistemas', 'Alta precisão'],
    armazenamento: ['Alta velocidade de leitura/escrita', 'Resistente a choques', 'Compatível com USB 3.0', 'Design compacto e portátil', 'Garantia de 3 anos'],
    tablet: ['Tela de alta resolução', 'Processador potente', 'Bateria de longa duração', 'Câmera de alta qualidade', 'Compatível com caneta stylus'],
    impressora: ['Impressão rápida e de qualidade', 'Conexão WiFi e USB', 'Tinta de alta durabilidade', 'Fácil configuração', 'Baixo custo por página'],
    rede: ['WiFi 6 de alta velocidade', 'Cobertura ampla', 'Fácil configuração', 'Segurança avançada', 'Compatível com todos os dispositivos'],
    componente: ['Alta performance', 'Compatibilidade ampla', 'Dissipação de calor eficiente', 'Garantia de 3 anos', 'Instalação simples'],
  },
  cozinha: {
    panelas: ['Antiaderente de alta qualidade', 'Cabo ergonômico', 'Compatível com fogão a gás e elétrico', 'Fácil de limpar', 'Garantia de 12 meses'],
    termico: ['Mantém temperatura por 24h', 'Aço inoxidável de alta qualidade', 'Tampa hermética', 'Livre de BPA', 'Design moderno'],
    louça: ['Porcelana de alta qualidade', 'Resistente a arranhões', 'Vai ao micro-ondas e lava-louças', 'Design elegante', 'Conjunto completo'],
    talheres: ['Aço inoxidável 18/10', 'Resistente à ferrugem', 'Design moderno', 'Fácil de limpar', 'Conjunto completo'],
    organizacao: ['Material resistente', 'Hermético e seguro', 'Empilhável', 'Vai ao micro-ondas', 'Livre de BPA'],
    utensilio: ['Material de alta qualidade', 'Ergonômico e confortável', 'Fácil de limpar', 'Durável e resistente', 'Design moderno'],
  },
  beleza: {
    cabelo: ['Tecnologia iônica', 'Temperatura ajustável', 'Proteção contra calor excessivo', 'Cabo giratório 360°', 'Bivolt automático'],
    pele: ['Dermatologicamente testado', 'Sem parabenos', 'Hipoalergênico', 'Fórmula avançada', 'Resultados visíveis em 7 dias'],
    masculino: ['Lâminas de precisão', 'Resistente à água', 'Recarregável via USB', 'Autonomia de 60 minutos', 'Inclui acessórios'],
    maquiagem: ['Pigmentação intensa', 'Longa duração', 'Fácil de aplicar', 'Dermatologicamente testado', 'Cores vibrantes'],
    perfume: ['Fragrância importada', 'Longa duração (8-12h)', 'Frasco elegante', 'Notas sofisticadas', 'Ideal para presente'],
  },
  esportes: {
    fitness: ['Material resistente e durável', 'Design ergonômico', 'Fácil de usar', 'Ideal para treinos intensos', 'Garantia de 12 meses'],
    musculacao: ['Borracha antiderrapante', 'Peso certificado', 'Acabamento premium', 'Durável e resistente', 'Ideal para iniciantes e avançados'],
    calcado: ['Solado de alta absorção', 'Cabedal respirável', 'Suporte para o arco do pé', 'Leve e confortável', 'Ideal para corrida e academia'],
    acessorio: ['Material resistente à água', 'Design ergonômico', 'Múltiplos compartimentos', 'Alças ajustáveis', 'Ideal para treinos e viagens'],
    yoga: ['Material antiderrapante', 'Espessura ideal para conforto', 'Fácil de limpar', 'Leve e portátil', 'Ecologicamente correto'],
    luta: ['Couro genuíno', 'Enchimento de alta densidade', 'Velcro de fechamento', 'Proteção para os punhos', 'Ideal para treinos intensos'],
    bola: ['Material de alta qualidade', 'Tamanho oficial', 'Costura reforçada', 'Ideal para campo e quadra', 'Durável e resistente'],
  },
  acessorios: {
    relogio: ['Movimento automático', 'Caixa em aço inoxidável', 'Resistente à água 50m', 'Pulseira ajustável', 'Garantia de 24 meses'],
    oculos: ['Lentes polarizadas UV400', 'Armação leve e resistente', 'Proteção total contra UV', 'Design moderno', 'Inclui estojo e flanela'],
    carteira: ['Couro legítimo', 'Múltiplos compartimentos', 'Proteção RFID', 'Design slim', 'Durável e elegante'],
    cinto: ['Couro legítimo', 'Fivela em metal', 'Múltiplos furos', 'Acabamento premium', 'Durável e resistente'],
    bone: ['Material respirável', 'Aba estruturada', 'Fechamento ajustável', 'Bordado de alta qualidade', 'Proteção UV'],
    bolsa: ['Couro de alta qualidade', 'Alça ajustável', 'Múltiplos compartimentos', 'Fecho magnético', 'Design elegante'],
    smartwatch: ['Monitor cardíaco', 'Notificações do smartphone', 'Resistente à água', 'Bateria de 7 dias', 'Compatível com iOS e Android'],
    joia: ['Ouro 18k', 'Acabamento polido', 'Fecho de segurança', 'Hipoalergênico', 'Certificado de autenticidade'],
    mala: ['Material resistente a impactos', 'Rodas giratórias 360°', 'Cadeado TSA', 'Expansível', 'Garantia de 2 anos'],
  },
  audio: {
    fone: ['Cancelamento de ruído ativo', 'Bluetooth 5.3', 'Bateria 30h', 'Driver de 40mm', 'Dobrável e portátil'],
    caixa: ['Potência de alta qualidade', 'Resistente à água IPX7', 'Bluetooth 5.0', 'Bateria de longa duração', 'Design compacto'],
    tv: ['Resolução 4K QLED', 'HDR10+ e Dolby Vision', 'Smart TV com WiFi', 'Processador de imagem avançado', 'Design ultrafino'],
    projetor: ['Resolução Full HD', 'Alta luminosidade', 'Conexão WiFi e Bluetooth', 'Correção trapezoidal automática', 'Silencioso'],
    microfone: ['Padrão cardioide', 'Conexão USB plug-and-play', 'Baixo ruído de fundo', 'Compatível com PC e Mac', 'Ideal para streaming'],
    receiver: ['Potência total 500W', 'Suporte a Dolby Atmos', 'Múltiplas entradas HDMI', 'Bluetooth integrado', 'Fácil configuração'],
  },
  brinquedos: {
    lego: ['Peças de alta qualidade', 'Compatível com outros sets LEGO', 'Estimula criatividade', 'Indicado para +8 anos', 'Instruções detalhadas'],
    boneca: ['Fala e chora de verdade', 'Olhos que abrem e fecham', 'Acessórios inclusos', 'Material seguro e atóxico', 'Indicado para +3 anos'],
    rc: ['Controle remoto de longo alcance', 'Bateria recarregável', 'Velocidade ajustável', 'Resistente a impactos', 'Indicado para +6 anos'],
    educativo: ['Estimula raciocínio lógico', 'Peças de alta qualidade', 'Imagem colorida e detalhada', 'Indicado para +12 anos', 'Horas de diversão'],
    drone: ['Câmera HD integrada', 'Controle via smartphone', 'Estabilização automática', 'Bateria de 15 minutos', 'Fácil de pilotar'],
    hotwheels: ['Pista com looping 360°', 'Inclui carrinhos', 'Fácil montagem', 'Compatível com outros sets', 'Indicado para +5 anos'],
    jogo: ['Para 2 a 6 jogadores', 'Regras simples e divertidas', 'Peças de alta qualidade', 'Indicado para todas as idades', 'Horas de diversão em família'],
    pelucia: ['Pelúcia macia e fofa', 'Material antialérgico', 'Lavável na máquina', 'Olhos de segurança', 'Indicado para todas as idades'],
  },
};

const sellerByCategory: Record<string, { name: string; icon: string }> = {
  phones: { name: 'TechStore Oficial', icon: 'ri-store-2-fill' },
  moda: { name: 'Fashion Store Oficial', icon: 'ri-store-2-fill' },
  casa: { name: 'Casa & Decor Store', icon: 'ri-store-2-fill' },
  moveis: { name: 'Móveis Premium Store', icon: 'ri-store-2-fill' },
  eletronicos: { name: 'Eletro Store Oficial', icon: 'ri-store-2-fill' },
  eletrodomesticos: { name: 'Eletrodomésticos Store', icon: 'ri-store-2-fill' },
  informatica: { name: 'Info Tech Store', icon: 'ri-store-2-fill' },
  cozinha: { name: 'Cozinha & Cia Store', icon: 'ri-store-2-fill' },
  beleza: { name: 'Beauty Store Oficial', icon: 'ri-store-2-fill' },
  esportes: { name: 'Sport Store Oficial', icon: 'ri-store-2-fill' },
  acessorios: { name: 'Acessórios Premium', icon: 'ri-store-2-fill' },
  audio: { name: 'Áudio & Vídeo Store', icon: 'ri-store-2-fill' },
  brinquedos: { name: 'Brinquedos Store', icon: 'ri-store-2-fill' },
};

function findProduct(id: number, categoria: string): { product: AnyProduct; categoria: string } | null {
  const catalog = catalogMap[categoria];
  if (catalog) {
    const found = catalog.find((p) => p.id === id);
    if (found) return { product: found, categoria };
  }
  for (const [cat, list] of Object.entries(catalogMap)) {
    const found = list.find((p) => p.id === id);
    if (found) return { product: found, categoria: cat };
  }
  return null;
}

const defaultSpecs = ['Produto de alta qualidade', 'Garantia de 12 meses', 'Frete grátis', 'Entrega rápida', 'Satisfação garantida'];

export default function Produto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const categoriaParam = searchParams.get('categoria') || 'phones';

  const result = findProduct(Number(id), categoriaParam);

  useEffect(() => {
    if (result) {
      const priceNum = parseFloat(
        result.product.price.replace('R$ ', '').replace(',', '.')
      );
      pixelViewContent({
        content_type: 'product',
        content_ids: [String(result.product.id)],
        description: result.product.name,
        value: priceNum,
        currency: 'BRL',
      });
    }
  }, [result?.product.id]);

  if (!result) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
        <i className="ri-error-warning-line text-5xl text-gray-300 mb-4"></i>
        <p className="text-gray-500 text-sm mb-4">Produto não encontrado</p>
        <button
          onClick={() => navigate(`/catalogo?categoria=${categoriaParam}`)}
          className="bg-blue-500 text-white text-sm font-semibold px-6 py-2.5 rounded-lg"
        >
          Voltar ao catálogo
        </button>
      </div>
    );
  }

  const { product: phone, categoria } = result;
  const categorySpecs = specsMapByCategory[categoria];
  const specs = categorySpecs?.[phone.brand] || categorySpecs?.[Object.keys(categorySpecs || {})[0]] || defaultSpecs;
  const seller = sellerByCategory[categoria] || sellerByCategory.phones;

  return (
    <div className="min-h-screen bg-gray-50">
      <ProductHeader categoria={categoria} />
      <ProductImageSection phone={phone} categoria={categoria} />
      <ProductDetails phone={phone} specs={specs} />
      <div className="h-2 bg-gray-100"></div>
      <PixPayment phone={phone} />
      <div className="h-2 bg-gray-100"></div>
      <ShippingInfo />
      <div className="h-2 bg-gray-100"></div>
      <SellerInfo sellerName={seller.name} />
      <div className="h-20"></div>
      <BuyButton categoria={categoria} productName={phone.name} productPrice={phone.price} />
    </div>
  );
}
