import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { prototype } from '../config/prototype'

type VariantChange = {
  category: string
  from: string
  to: string
}

type VariantContextValue = {
  activeVariants: Record<string, string>
  setVariant: (category: string, name: string) => void
  changes: VariantChange[]
  exportChanges: () => void
  editMode: boolean
  setEditMode: (enabled: boolean) => void
}

const VariantContext = createContext<VariantContextValue | null>(null)

export function VariantProvider({ children }: { children: ReactNode }) {
  // Initialize from prototype config
  const defaultVariants: Record<string, string> = {
    nav: prototype.nav,
    layout: prototype.layout,
    sidebar: prototype.sidebar,
  }

  const [activeVariants, setActiveVariants] = useState<Record<string, string>>(defaultVariants)
  const [changes, setChanges] = useState<VariantChange[]>([])
  const [editMode, setEditMode] = useState(false)

  const setVariant = (category: string, name: string) => {
    const currentValue = activeVariants[category]
    if (currentValue === name) return // no change

    setActiveVariants((prev) => ({
      ...prev,
      [category]: name,
    }))

    // Track change only if it differs from the default
    const defaultValue = defaultVariants[category]
    if (name !== defaultValue) {
      setChanges((prev) => [
        ...prev,
        {
          category,
          from: currentValue,
          to: name,
        },
      ])
    } else {
      // If changing back to default, remove the change entry
      setChanges((prev) => prev.filter((c) => !(c.category === category && c.to === name)))
    }
  }

  const exportChanges = () => {
    const exportData = {
      activeVariants,
      changes,
      exportedAt: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `variant-changes-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <VariantContext.Provider value={{ activeVariants, setVariant, changes, exportChanges, editMode, setEditMode }}>
      {children}
    </VariantContext.Provider>
  )
}

export function useVariantContext() {
  const context = useContext(VariantContext)
  if (!context) {
    throw new Error('useVariantContext must be used within VariantProvider')
  }
  return context
}
