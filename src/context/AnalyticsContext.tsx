import { createContext, useContext, useState } from 'react'

type AnalyticsContextValue = {
  enabled: boolean
  setEnabled: (enabled: boolean) => void
}

const AnalyticsContext = createContext<AnalyticsContextValue | undefined>(undefined)

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(() => import.meta.env.VITE_ANALYTICS_ENABLED === 'true')

  return (
    <AnalyticsContext.Provider value={{ enabled, setEnabled }}>
      {children}
    </AnalyticsContext.Provider>
  )
}

export function useAnalyticsContext() {
  const context = useContext(AnalyticsContext)
  if (!context) {
    throw new Error('useAnalyticsContext must be used within AnalyticsProvider')
  }
  return context
}
