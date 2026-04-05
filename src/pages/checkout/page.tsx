import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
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
import { pixelInitiateCheckout } from '@/utils/tiktokPixel';

type AnyProduct = { id: number; name: string; price: string; originalPrice: string; image: string };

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

function findProduct(id: number, categoria: string): AnyProduct | null {
  const catalog = catalogMap[categoria];
  if (catalog) {
    const found = catalog.find((p) => p.id === id);
    if (found) return found;
  }
  for (const list of Object.values(catalogMap)) {
    const found = list.find((p) => p.id === id);
    if (found) return found;
  }
  return null;
}

function getDeliveryDates(): { startDate: string; endDate: string } {
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() + 2);
  const end = new Date(now);
  end.setDate(now.getDate() + 3);
  const months = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
  ];
  const formatDate = (d: Date) => `${d.getDate()} de ${months[d.getMonth()]}`;
  return { startDate: formatDate(start), endDate: formatDate(end) };
}

// CPF validation
function validateCPF(cpf: string): boolean {
  const cleaned = cpf.replace(/\D/g, '');
  if (cleaned.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cleaned)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(cleaned[i]) * (10 - i);
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleaned[9])) return false;
  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(cleaned[i]) * (11 - i);
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  return remainder === parseInt(cleaned[10]);
}

function maskCPF(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  return digits
    .replace(/^(\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/^(\d{3})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3-$4');
}

function maskCEP(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  return digits.replace(/^(\d{5})(\d)/, '$1-$2');
}

function maskTelefone(value: string): string {
  const cleaned = value.replace(/\D/g, '').slice(0, 11);
  return cleaned
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2');
}

const inputClass =
  'w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl text-gray-800 focus:outline-none focus:border-blue-500 bg-white';
const inputStyle = { fontSize: '16px' };

interface FormData {
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  cep: string;
  rua: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  estado: string;
}

interface FormErrors {
  cpf?: string;
  cep?: string;
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('id');
  const categoriaParam = searchParams.get('categoria') || 'phones';
  const product = findProduct(Number(productId), categoriaParam);

  const [submitting, setSubmitting] = useState(false);
  const [cepLoading, setCepLoading] = useState(false);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<FormData>({
    nome: '',
    cpf: '',
    telefone: '',
    email: '',
    cep: '',
    rua: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
  });

  const { startDate: deliveryStart, endDate: deliveryEnd } = useMemo(() => getDeliveryDates(), []);
  const checkoutFired = useRef(false);
  const lastCepFetched = useRef('');

  useEffect(() => {
    if (!product) {
      navigate('/catalogo');
      return;
    }
    if (!checkoutFired.current) {
      checkoutFired.current = true;
      const priceNum = parseFloat(product.price.replace('R$ ', '').replace(',', '.'));
      pixelInitiateCheckout({
        content_type: 'product',
        content_ids: [String(product.id)],
        description: product.name,
        value: priceNum,
        currency: 'BRL',
      });
    }
  }, [product, navigate]);

  if (!product) return null;

  const buscarCep = async (cepValue: string) => {
    const cepLimpo = cepValue.replace(/\D/g, '');
    if (cepLimpo.length !== 8) return;
    if (cepLimpo === lastCepFetched.current) return;
    lastCepFetched.current = cepLimpo;
    setCepLoading(true);
    setFormErrors((prev) => ({ ...prev, cep: undefined }));
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await response.json();
      if (data.erro) {
        setFormErrors((prev) => ({ ...prev, cep: 'CEP inválido. Verifique e tente novamente.' }));
        lastCepFetched.current = '';
      } else {
        setFormData((prev) => ({
          ...prev,
          rua: data.logradouro || prev.rua,
          bairro: data.bairro || prev.bairro,
          cidade: data.localidade || prev.cidade,
          estado: data.uf || prev.estado,
        }));
      }
    } catch {
      setFormErrors((prev) => ({ ...prev, cep: 'Erro ao buscar CEP. Preencha o endereço manualmente.' }));
      lastCepFetched.current = '';
    } finally {
      setCepLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === 'cpf') {
      const masked = maskCPF(value);
      setFormData((prev) => ({ ...prev, cpf: masked }));
      if (formErrors.cpf) setFormErrors((prev) => ({ ...prev, cpf: undefined }));
    } else if (name === 'telefone') {
      setFormData((prev) => ({ ...prev, telefone: maskTelefone(value) }));
    } else if (name === 'cep') {
      const masked = maskCEP(value);
      setFormData((prev) => ({ ...prev, cep: masked }));
      if (formErrors.cep) setFormErrors((prev) => ({ ...prev, cep: undefined }));
      // Auto-trigger lookup when 8 digits are complete
      const digits = value.replace(/\D/g, '');
      if (digits.length === 8) {
        buscarCep(digits);
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleCepBlur = () => {
    buscarCep(formData.cep);
  };

  const validateForm = (): boolean => {
    const errors: FormErrors = {};
    if (!validateCPF(formData.cpf)) {
      errors.cpf = 'CPF inválido. Verifique os dados informados.';
    }
    const cepDigits = formData.cep.replace(/\D/g, '');
    if (cepDigits.length !== 8) {
      errors.cep = 'CEP inválido. Verifique e tente novamente.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);

    const params = new URLSearchParams();
    params.append('produto', product.name);
    params.append('preco', product.price);
    params.append('nome', formData.nome);
    params.append('cpf', formData.cpf);
    params.append('email', formData.email);
    params.append('telefone', formData.telefone);
    params.append('cep', formData.cep);
    params.append('rua', formData.rua);
    params.append('numero', formData.numero);
    params.append('complemento', formData.complemento);
    params.append('bairro', formData.bairro);
    params.append('cidade', formData.cidade);
    params.append('estado', formData.estado);

    try {
      await fetch('https://readdy.ai/api/form/d6ajfavmvg9ih2c7albg', {
        method: 'POST',
        body: params,
      });

      // Navigate to confirmation page with all order data
      const confirmParams = new URLSearchParams();
      confirmParams.append('produto', product.name);
      confirmParams.append('preco', product.price);
      confirmParams.append('nome', formData.nome);
      confirmParams.append('cpf', formData.cpf);
      confirmParams.append('email', formData.email);
      confirmParams.append('telefone', formData.telefone);
      confirmParams.append('cep', formData.cep);
      confirmParams.append('rua', formData.rua);
      confirmParams.append('numero', formData.numero);
      confirmParams.append('complemento', formData.complemento);
      confirmParams.append('bairro', formData.bairro);
      confirmParams.append('cidade', formData.cidade);
      confirmParams.append('estado', formData.estado);

      navigate(`/confirmacao?${confirmParams.toString()}`);
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      // Even on error, navigate to confirmation so user can still pay
      const confirmParams = new URLSearchParams();
      confirmParams.append('produto', product.name);
      confirmParams.append('preco', product.price);
      confirmParams.append('nome', formData.nome);
      confirmParams.append('cpf', formData.cpf);
      confirmParams.append('email', formData.email);
      confirmParams.append('telefone', formData.telefone);
      confirmParams.append('cep', formData.cep);
      confirmParams.append('rua', formData.rua);
      confirmParams.append('numero', formData.numero);
      confirmParams.append('complemento', formData.complemento);
      confirmParams.append('bairro', formData.bairro);
      confirmParams.append('cidade', formData.cidade);
      confirmParams.append('estado', formData.estado);
      navigate(`/confirmacao?${confirmParams.toString()}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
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

      <div className="px-4 py-4 space-y-4 max-w-lg mx-auto">
        {/* Produto */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex gap-3 items-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-20 object-contain rounded-xl bg-gray-50 flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-700 leading-tight mb-2 line-clamp-2">{product.name}</p>
              <p className="text-xl font-black text-green-600">GRÁTIS</p>
              <p className="text-xs text-gray-500 mt-0.5">+ {product.price} frete e impostos</p>
            </div>
          </div>
        </div>

        {/* Formulário */}
        <form
          id="checkout-form"
          data-readdy-form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl p-4 shadow-sm space-y-4"
        >
          {/* ── DADOS PESSOAIS ── */}
          <h2 className="text-base font-bold text-gray-900">Dados Pessoais</h2>

          {/* Nome */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Nome Completo <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                <i className="ri-user-line text-gray-400 text-base"></i>
              </div>
              <input
                type="text"
                name="nome"
                value={formData.nome}
                onChange={handleInputChange}
                required
                autoComplete="name"
                className={inputClass}
                style={inputStyle}
                placeholder="Digite seu nome completo"
              />
            </div>
          </div>

          {/* CPF */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              CPF <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                <i className="ri-id-card-line text-gray-400 text-base"></i>
              </div>
              <input
                type="text"
                name="cpf"
                value={formData.cpf}
                onChange={handleInputChange}
                required
                inputMode="numeric"
                autoComplete="off"
                className={`${inputClass} ${formErrors.cpf ? 'border-red-400 focus:border-red-400' : ''}`}
                style={inputStyle}
                placeholder="000.000.000-00"
              />
            </div>
            {formErrors.cpf && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <i className="ri-error-warning-line"></i>
                {formErrors.cpf}
              </p>
            )}
          </div>

          {/* Telefone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Telefone <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                <i className="ri-phone-line text-gray-400 text-base"></i>
              </div>
              <input
                type="tel"
                name="telefone"
                value={formData.telefone}
                onChange={handleInputChange}
                required
                autoComplete="tel"
                inputMode="tel"
                className={inputClass}
                style={inputStyle}
                placeholder="(00) 00000-0000"
              />
            </div>
          </div>

          {/* E-mail */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              E-mail <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                <i className="ri-mail-line text-gray-400 text-base"></i>
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                autoComplete="email"
                inputMode="email"
                className={inputClass}
                style={inputStyle}
                placeholder="seu@email.com"
              />
            </div>
          </div>

          {/* ── ENDEREÇO DE ENTREGA ── */}
          <div className="pt-2 border-t border-gray-100">
            <h2 className="text-base font-bold text-gray-900 mb-4">Endereço de Entrega</h2>

            {/* CEP */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                CEP <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                  {cepLoading ? (
                    <i className="ri-loader-4-line text-blue-500 text-base animate-spin"></i>
                  ) : (
                    <i className="ri-map-pin-line text-gray-400 text-base"></i>
                  )}
                </div>
                <input
                  type="text"
                  name="cep"
                  value={formData.cep}
                  onChange={handleInputChange}
                  onBlur={handleCepBlur}
                  required
                  autoComplete="postal-code"
                  inputMode="numeric"
                  className={`${inputClass} ${formErrors.cep ? 'border-red-400 focus:border-red-400' : ''}`}
                  style={inputStyle}
                  placeholder="00000-000"
                />
              </div>
              {formErrors.cep && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <i className="ri-error-warning-line"></i>
                  {formErrors.cep}
                </p>
              )}
              {cepLoading && (
                <p className="text-blue-500 text-xs mt-1">Buscando endereço...</p>
              )}
            </div>

            {/* Rua */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Rua <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                  <i className="ri-road-map-line text-gray-400 text-base"></i>
                </div>
                <input
                  type="text"
                  name="rua"
                  value={formData.rua}
                  onChange={handleInputChange}
                  required
                  autoComplete="street-address"
                  className={inputClass}
                  style={inputStyle}
                  placeholder="Nome da rua"
                />
              </div>
            </div>

            {/* Número + Complemento lado a lado */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Número <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                    <i className="ri-hashtag text-gray-400 text-base"></i>
                  </div>
                  <input
                    type="text"
                    name="numero"
                    value={formData.numero}
                    onChange={handleInputChange}
                    required
                    inputMode="numeric"
                    className={inputClass}
                    style={inputStyle}
                    placeholder="Nº"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Complemento
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                    <i className="ri-home-4-line text-gray-400 text-base"></i>
                  </div>
                  <input
                    type="text"
                    name="complemento"
                    value={formData.complemento}
                    onChange={handleInputChange}
                    className={inputClass}
                    style={inputStyle}
                    placeholder="Apto, bloco..."
                  />
                </div>
              </div>
            </div>

            {/* Bairro */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Bairro <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                  <i className="ri-community-line text-gray-400 text-base"></i>
                </div>
                <input
                  type="text"
                  name="bairro"
                  value={formData.bairro}
                  onChange={handleInputChange}
                  required
                  className={inputClass}
                  style={inputStyle}
                  placeholder="Nome do bairro"
                />
              </div>
            </div>

            {/* Cidade + Estado lado a lado */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Cidade <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                    <i className="ri-building-2-line text-gray-400 text-base"></i>
                  </div>
                  <input
                    type="text"
                    name="cidade"
                    value={formData.cidade}
                    onChange={handleInputChange}
                    required
                    autoComplete="address-level2"
                    className={inputClass}
                    style={inputStyle}
                    placeholder="Cidade"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Estado <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center pointer-events-none">
                    <i className="ri-map-2-line text-gray-400 text-base"></i>
                  </div>
                  <input
                    type="text"
                    name="estado"
                    value={formData.estado}
                    onChange={handleInputChange}
                    required
                    autoComplete="address-level1"
                    maxLength={2}
                    className={inputClass}
                    style={inputStyle}
                    placeholder="UF"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Botão Confirmar */}
          <button
            type="submit"
            disabled={submitting || cepLoading}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-base shadow-md active:bg-blue-700 disabled:opacity-70 transition-all"
            style={{ minHeight: '52px' }}
          >
            {submitting ? 'Processando...' : 'Confirmar a compra'}
          </button>
        </form>
      </div>
    </div>
  );
}
