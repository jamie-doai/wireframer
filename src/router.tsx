import { createBrowserRouter } from 'react-router-dom'
import { App } from './App'
import HomePage from './pages/HomePage'
import ExamplePage from './pages/ExamplePage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import ConfirmationPage from './pages/ConfirmationPage'

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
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
    ],
  },
])
