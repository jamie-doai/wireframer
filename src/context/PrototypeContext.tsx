import { createContext, useContext, useEffect, useState } from 'react'
import { prototype } from '../config/prototype'
import type { FlowDef, FlowStep } from './types'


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
  const [flows] = useState<FlowDef[]>(() => {
    const globalFlowModules = import.meta.glob<{ default: FlowDef }>('../flows/*.json', { eager: true })
    const projectFlowModules = import.meta.glob<{ default: FlowDef }>('../projects/*/flows/*.json', { eager: true })
    const flowModules = { ...globalFlowModules, ...projectFlowModules }
    const activeProjectSegment = `/projects/${prototype.activeProject}/`

    return Object.entries(flowModules)
      .map(([path, module]) => ({ path, flow: module.default }))
      .sort((a, b) => {
        const aPath = a.path
        const bPath = b.path
        const aIsActive = aPath.includes(activeProjectSegment)
        const bIsActive = bPath.includes(activeProjectSegment)

        if (aIsActive && !bIsActive) return -1
        if (!aIsActive && bIsActive) return 1
        if (a.flow.id !== b.flow.id) return a.flow.id.localeCompare(b.flow.id)
        return aPath.localeCompare(bPath)
      })
      .map(({ flow }) => flow)
  })
  const [activeFlowId, setActiveFlowId] = useState<string | null>(null)
  const [activeStepIndex, setActiveStepIndex] = useState(0)

  // Set default flow after flows are loaded
  useEffect(() => {
    if (flows.length > 0 && !activeFlowId) {
      setActiveFlowId(flows[0].id)
    }
  }, [flows, activeFlowId])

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
