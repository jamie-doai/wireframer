import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { PrototypeProvider } from './context/PrototypeContext'
import { AnalyticsProvider } from './context/AnalyticsContext'
import { VariantProvider } from './context/VariantContext'
import './index.css'
import mermaid from 'mermaid'

mermaid.initialize({ startOnLoad: false })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AnalyticsProvider>
      <PrototypeProvider>
        <VariantProvider>
          <RouterProvider router={router} />
        </VariantProvider>
      </PrototypeProvider>
    </AnalyticsProvider>
  </StrictMode>
)