import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IntroducaoPage = lazy(() => import('../pages/introducao/page'));
const QuizPage = lazy(() => import('../pages/quiz/page'));
const ResultadoPage = lazy(() => import('../pages/resultado/page'));
const CatalogoPage = lazy(() => import('../pages/catalogo/page'));
const ProdutoPage = lazy(() => import('../pages/produto/page'));
const CheckoutPage = lazy(() => import('../pages/checkout/page'));
const ConfirmacaoPage = lazy(() => import('../pages/confirmacao/page'));
const ParabensPage = lazy(() => import('../pages/parabens/page'));
const NotFoundPage = lazy(() => import('../pages/NotFound'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <IntroducaoPage />,
  },
  {
    path: '/quiz',
    element: <QuizPage />,
  },
  {
    path: '/resultado',
    element: <ResultadoPage />,
  },
  {
    path: '/catalogo',
    element: <CatalogoPage />,
  },
  {
    path: '/produto/:id',
    element: <ProdutoPage />,
  },
  {
    path: '/checkout',
    element: <CheckoutPage />,
  },
  {
    path: '/confirmacao',
    element: <ConfirmacaoPage />,
  },
  {
    path: '/parabens',
    element: <ParabensPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export default routes;
