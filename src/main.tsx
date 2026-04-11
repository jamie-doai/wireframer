import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { PrototypeProvider } from './context/PrototypeContext'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrototypeProvider>
      <RouterProvider router={router} />
    </PrototypeProvider>
  </StrictMode>,
)
