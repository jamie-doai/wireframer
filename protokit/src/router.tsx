import { createBrowserRouter } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ExamplePage from './pages/ExamplePage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import ConfirmationPage from './pages/ConfirmationPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/example',
    element: <ExamplePage />,
  },
  {
    path: '/product',
    element: <ProductPage />,
  },
  {
    path: '/cart',
    element: <CartPage />,
  },
  {
    path: '/confirmation',
    element: <ConfirmationPage />,
  },
])
