import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { PrototypeProvider } from './context/PrototypeContext'
import { DevPanel } from './panels/DevPanel'
import { FlowProgress } from './components/FlowProgress'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrototypeProvider>
      <RouterProvider router={router} />
      <DevPanel />
      <FlowProgress />
    </PrototypeProvider>
  </StrictMode>,
)
