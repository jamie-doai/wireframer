import { createContext, useContext, useEffect, useState } from 'react'

export type FlowStep = {
  label: string
  route: string
}

export type FlowDef = {
  id: string
  title: string
  description: string
  persona: string
  diagram: string
  steps: FlowStep[]
}

type PrototypeContextValue = {
  flows: FlowDef[]
  activeFlowId: string | null
  activeStepIndex: number
  setFlow: (id: string) => void
  nextStep: () => void
  prevStep: () => void
  goToStep: (index: number) => void
  activeFlow: FlowDef | null
  activeSteps: FlowStep[]
}

const PrototypeContext = createContext<PrototypeContextValue | undefined>(undefined)

export function PrototypeProvider({ children }: { children: React.ReactNode }) {
  const [flows, setFlows] = useState<FlowDef[]>([])
  const [activeFlowId, setActiveFlowId] = useState<string | null>(null)
  const [activeStepIndex, setActiveStepIndex] = useState(0)

  useEffect(() => {
    const flowModules = import.meta.glob<{ default: FlowDef }>('../flows/*.json', { eager: true })
    const loadedFlows = Object.entries(flowModules)
      .map(([, module]) => module.default)
      .sort((a, b) => a.id.localeCompare(b.id))
    setFlows(loadedFlows)
  }, [])

  const activeFlow = flows.find((f) => f.id === activeFlowId) ?? null
  const activeSteps = activeFlow?.steps ?? []

  const setFlow = (id: string) => {
    setActiveFlowId(id)
    setActiveStepIndex(0)
  }

  const nextStep = () => {
    if (activeFlow && activeStepIndex < activeFlow.steps.length - 1) {
      setActiveStepIndex((prev) => prev + 1)
    }
  }

  const prevStep = () => {
    if (activeStepIndex > 0) {
      setActiveStepIndex((prev) => prev - 1)
    }
  }

  const goToStep = (index: number) => {
    if (index >= 0 && index < activeSteps.length) {
      setActiveStepIndex(index)
    }
  }

  const value: PrototypeContextValue = {
    flows,
    activeFlowId,
    activeStepIndex,
    setFlow,
    nextStep,
    prevStep,
    goToStep,
    activeFlow,
    activeSteps,
  }

  return <PrototypeContext.Provider value={value}>{children}</PrototypeContext.Provider>
}

export function usePrototype() {
  const context = useContext(PrototypeContext)
  if (!context) {
    throw new Error('usePrototype must be used within PrototypeProvider')
  }
  return context
}
