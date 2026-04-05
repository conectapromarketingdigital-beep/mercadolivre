import { useEffect, useRef, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { pixelAddPaymentInfo } from '@/utils/tiktokPixel';

const checkoutUrls: { [key: string]: string } = {
  '149,90': 'https://invictuspaycheckout.com.br/c/novo-checkout-Xc2soo',
  '299,90': 'https://invictuspaycheckout.com.br/c/mercado-livre-copia-copia-copia-copia-copia-copia-copia-copia-copia-copia-cOI1dn',
  '159,90': 'https://invictuspaycheckout.com.br/c/mercado-livre-copia-copia-ev1rqE',
  '179,90': 'https://invictuspaycheckout.com.br/c/mercado-livre-copia-copia-copia-MU7G14',
  '449,90': 'https://invictuspaycheckout.com.br/c/mercado-livre-copia-copia-copia-copia-nk74u8',
  '349,90': 'https://invictuspaycheckout.com.br/c/mercado-livre-copia-copia-copia-copia-copia-mrN55s',
  '249,90': 'https://invictuspaycheckout.com.br/c/mercado-livre-copia-copia-copia-copia-copia-copia-GK6Djx',
  '199,90': 'https://invictuspaycheckout.com.br/c/mercado-livre-copia-copia-copia-copia-copia-copia-copia-XUxDaR',
  '139,90': 'https://invictuspaycheckout.com.br/c/mercado-livre-copia-copia-copia-copia-copia-copia-copia-copia-copia-copia-ngVCRd',
  '169,90': 'https://invictuspaycheckout.com.br/c/mercado-livre-copia-copia-copia-copia-copia-copia-copia-copia-copia-copia-copia-copia-copia-Q0kYtd',
  '27,90': 'https://invictuspaycheckout.com.br/c/mercado-livre-copia-copia-copia-copia-copia-copia-copia-copia-O0rf2h',
  '37,90': 'https://invictuspaycheckout.com.br/c/mercado-livre-copia-copia-copia-copia-copia-copia-copia-copia-copia-zR0URR',
  '22,90': 'https://invictuspaycheckout.com.br/c/mercado-livre-copia-copia-copia-copia-copia-copia-copia-copia-copia-copia-UvFssx',
};

function getDeliveryDates(): { startDate: string; endDate: string } {
  const now = new Date();
  const addBusinessDays = (date: Date, days: number): Date => {
    const result = new Date(date);
    let added = 0;
    while (added < days) {
      result.setDate(result.getDate() + 1);
      const day = result.getDay();
      if (day !== 0 && day !== 6) added++;
    }
    return result;
  };
  const start = addBusinessDays(now, 10);
  const end = addBusinessDays(now, 14);
  const months = [
    'jan', 'fev', 'mar', 'abr', 'mai', 'jun',
    'jul', 'ago', 'set', 'out', 'nov', 'dez',
  ];
  const fmt = (d: Date) => `${d.getDate()} de ${months[d.getMonth()]}`;
  return { startDate: fmt(start), endDate: fmt(end) };
}

interface InfoRowProps {
  label: string;
  value: string;
}

function InfoRow({ label, value }: InfoRowProps) {
  if (!value) return null;
  return (
    <div className="flex justify-between items-start py-2 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-500 flex-shrink-0 mr-3">{label}</span>
      <span className="text-sm text-gray-800 font-medium text-right">{value}</span>
    </div>
  );
}

interface SectionCardProps {
  icon: string;
  title: string;
  children: React.ReactNode;
}

function SectionCard({ icon, title, children }: SectionCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
        <div className="w-7 h-7 flex items-center justify-center">
          <i className={`${icon} text-blue-600 text-lg`}></i>
        </div>
        <h2 className="text-sm font-bold text-gray-900">{title}</h2>
      </div>
      <div className="px-4 py-1">{children}</div>
    </div>
  );
}

export default function ConfirmacaoPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const pixelFired = useRef(false);

  const produto = searchParams.get('produto') || '';
  const preco = searchParams.get('preco') || '';
  const nome = searchParams.get('nome') || '';
  const cpf = searchParams.get('cpf') || '';
  const email = searchParams.get('email') || '';
  const telefone = searchParams.get('telefone') || '';
  const cep = searchParams.get('cep') || '';
  const rua = searchParams.get('rua') || '';
  const numero = searchParams.get('numero') || '';
  const complemento = searchParams.get('complemento') || '';
  const bairro = searchParams.get('bairro') || '';
  const cidade = searchParams.get('cidade') || '';
  const estado = searchParams.get('estado') || '';

  const { startDate, endDate } = useMemo(() => getDeliveryDates(), []);

  const enderecoCompleto = [rua, numero, complemento].filter(Boolean).join(', ');
  const cidadeEstado = [cidade, estado].filter(Boolean).join(' - ');

  const precoValue = preco.replace('R$ ', '');
  const checkoutUrl = checkoutUrls[precoValue];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (!produto || !preco) {
      navigate('/checkout');
    }
  }, [produto, preco, navigate]);

  const handleConfirmar = () => {
    if (!pixelFired.current) {
      pixelFired.current = true;
      const priceNum = parseFloat(preco.replace('R$ ', '').replace(',', '.'));
      pixelAddPaymentInfo({
        value: priceNum,
        currency: 'BRL',
        description: produto,
      });
    }

    if (checkoutUrl) {
      window.location.href = checkoutUrl;
    }
  };

  if (!produto || !preco) return null;

  return (
    <div className="min-h-screen bg-gray-50 pb-28">
      {/* Header */}
      <div className="bg-yellow-400 px-4 py-3 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full active:bg-yellow-500"
        >
          <i className="ri-arrow-left-line text-xl text-gray-900"></i>
        </button>
        <img
          src="https://i.ibb.co/kVxLVqG6/Logotipo-Mercado-Livre.png"
          alt="Mercado Livre"
          className="h-7 object-contain"
        />
        <div className="w-10"></div>
      </div>

      <div className="px-4 pt-4 pb-4 max-w-lg mx-auto space-y-3">
        {/* Título */}
        <div className="pt-1 pb-2">
          <h1 className="text-xl font-black text-gray-900">Revise e confirme</h1>
          <p className="text-sm text-gray-500 mt-0.5">Confira os dados antes de finalizar</p>
        </div>

        {/* Resumo do pedido */}
        <SectionCard icon="ri-shopping-bag-3-line" title="Resumo do pedido">
          <div className="py-1">
            <InfoRow label="Produto" value={produto} />
            <InfoRow label="Valor" value={`R$ ${precoValue}`} />
            <InfoRow label="Pagamento" value="Pix" />
            <div className="flex justify-between items-center py-2 mt-1">
              <span className="text-sm font-bold text-gray-900">Total</span>
              <span className="text-lg font-black text-green-600">R$ {precoValue}</span>
            </div>
          </div>
        </SectionCard>

        {/* Dados da fatura */}
        <SectionCard icon="ri-user-3-line" title="Dados da fatura">
          <div className="py-1">
            <InfoRow label="Nome" value={nome} />
            <InfoRow label="CPF" value={cpf} />
            {email && <InfoRow label="E-mail" value={email} />}
            {telefone && <InfoRow label="Telefone" value={telefone} />}
          </div>
        </SectionCard>

        {/* Endereço de entrega */}
        <SectionCard icon="ri-map-pin-2-line" title="Endereço de entrega">
          <div className="py-1">
            <InfoRow label="CEP" value={cep} />
            {enderecoCompleto && <InfoRow label="Endereço" value={enderecoCompleto} />}
            {bairro && <InfoRow label="Bairro" value={bairro} />}
            {cidadeEstado && <InfoRow label="Cidade/UF" value={cidadeEstado} />}
          </div>
        </SectionCard>

        {/* Prazo de entrega */}
        <SectionCard icon="ri-truck-line" title="Prazo de entrega">
          <div className="py-3 flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center bg-blue-50 rounded-xl flex-shrink-0">
              <i className="ri-calendar-check-line text-blue-600 text-lg"></i>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Entrega estimada entre {startDate} e {endDate}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">10 a 14 dias úteis após confirmação</p>
            </div>
          </div>
        </SectionCard>

        {/* Pix info */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3">
          <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
            <i className="ri-secure-payment-line text-blue-600 text-xl"></i>
          </div>
          <div>
            <p className="text-sm font-bold text-blue-800">Pagamento via Pix</p>
            <p className="text-xs text-blue-700 mt-0.5 leading-relaxed">
              Após confirmar, você será direcionado para a tela de pagamento Pix. O pedido é confirmado somente após o pagamento.
            </p>
          </div>
        </div>
      </div>

      {/* Botão fixo no rodapé */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4 shadow-lg z-50">
        <div className="max-w-lg mx-auto">
          <button
            onClick={handleConfirmar}
            className="w-full bg-green-600 active:bg-green-700 text-white py-4 rounded-2xl font-black text-base shadow-md transition-all flex items-center justify-center gap-2"
            style={{ minHeight: '56px' }}
          >
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-secure-payment-line text-white text-lg"></i>
            </div>
            Confirmar a compra via Pix
          </button>
          <p className="text-center text-xs text-gray-400 mt-2">
            Ambiente seguro e criptografado
          </p>
        </div>
      </div>
    </div>
  );
}
