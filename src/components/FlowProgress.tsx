import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { usePrototype } from '../context/PrototypeContext'

type FlowProgressProps = {
  onOpenFlowViewer?: () => void
}

export function FlowProgress({ onOpenFlowViewer }: FlowProgressProps) {
  const { activeFlowId, activeStepIndex, activeSteps, goToStep } = usePrototype()
  const location = useLocation()

  // Sync step index with current route
  useEffect(() => {
    if (activeSteps.length > 0) {
      const currentStepIndex = activeSteps.findIndex((step) => step.route === location.pathname)
      if (currentStepIndex !== -1 && currentStepIndex !== activeStepIndex) {
        goToStep(currentStepIndex)
      }
    }
  }, [location.pathname, activeSteps, activeStepIndex, goToStep])

  const isHidden = !activeFlowId || location.pathname === '/'

  if (isHidden) {
    return null
  }

  return (
    <div className="fixed bottom-20 right-4 z-40">
      <button
        onClick={() => onOpenFlowViewer?.()}
        className="border border-gray-400 bg-white px-4 py-1.5 text-xs text-gray-800 hover:bg-gray-100"
      >
        Stage {activeStepIndex + 1}/{activeSteps.length}
      </button>
    </div>
  )
}
