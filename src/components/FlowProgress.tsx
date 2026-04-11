import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { usePrototype } from '../context/PrototypeContext'

export function FlowProgress() {
  const { activeFlowId, activeStepIndex, activeSteps, goToStep } = usePrototype()
  const navigate = useNavigate()
  const location = useLocation()
  const [expanded, setExpanded] = useState(false)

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

  const handleStepClick = (index: number) => {
    goToStep(index)
    navigate(activeSteps[index].route)
  }

  return (
    <div className="fixed bottom-20 right-4 z-40">
      {!expanded ? (
        <button
          onClick={() => setExpanded(true)}
          className="border border-gray-400 bg-white px-4 py-1.5 text-xs text-gray-800 hover:bg-gray-100"
        >
          Stage {activeStepIndex + 1}/{activeSteps.length}
        </button>
      ) : (
        <div className="border border-gray-400 bg-white p-3">
          <div className="mb-3 flex flex-col gap-2">
            {activeSteps.map((step, index) => (
              <button
                key={step.route}
                onClick={() => handleStepClick(index)}
                className={`text-left text-xs px-2 py-1 ${
                  index === activeStepIndex ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'
                } hover:bg-gray-200`}
              >
                {step.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setExpanded(false)}
            className="text-xs text-gray-800 hover:underline"
          >
            collapse
          </button>
        </div>
      )}
    </div>
  )
}
