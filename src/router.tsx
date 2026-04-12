import { createBrowserRouter } from 'react-router-dom'
import { App } from './App'
import HomePage from './pages/HomePage'
import ExamplePage from './pages/ExamplePage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import ConfirmationPage from './pages/ConfirmationPage'
import DemoLanding from './pages/demo/DemoLanding'
import DemoFeatures from './pages/demo/DemoFeatures'
import DemoPricing from './pages/demo/DemoPricing'
import DemoTestimonials from './pages/demo/DemoTestimonials'
import DemoSignup from './pages/demo/DemoSignup'
import DemoDashboard from './pages/demo/DemoDashboard'
import DemoHelp from './pages/demo/DemoHelp'
import DashboardPage from './pages/tm/DashboardPage'
import TaskListPage from './pages/tm/TaskListPage'
import TaskDetailPage from './pages/tm/TaskDetailPage'
import SettingsPage from './pages/tm/SettingsPage'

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
      {
        path: '/demo/landing',
        element: <DemoLanding />,
      },
      {
        path: '/demo/features',
        element: <DemoFeatures />,
      },
      {
        path: '/demo/pricing',
        element: <DemoPricing />,
      },
      {
        path: '/demo/testimonials',
        element: <DemoTestimonials />,
      },
      {
        path: '/demo/signup',
        element: <DemoSignup />,
      },
      {
        path: '/demo/dashboard',
        element: <DemoDashboard />,
      },
      {
        path: '/demo/help',
        element: <DemoHelp />,
      },
      {
        path: '/tm/dashboard',
        element: <DashboardPage />,
      },
      {
        path: '/tm/tasks',
        element: <TaskListPage />,
      },
      {
        path: '/tm/task-detail',
        element: <TaskDetailPage />,
      },
      {
        path: '/tm/settings',
        element: <SettingsPage />,
      },
    ],
  },
])
