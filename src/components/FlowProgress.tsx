import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { usePrototype } from '../context/PrototypeContext'

export function FlowProgress() {
  const { activeFlowId, activeStepIndex, activeSteps, goToStep } = usePrototype()
  const navigate = useNavigate()
  const location = useLocation()
  const [expanded, setExpanded] = useState(false)

  const isHidden = !activeFlowId || location.pathname === '/'

  if (isHidden) {
    return null
  }

  const handleStepClick = (index: number) => {
    goToStep(index)
    navigate(activeSteps[index].route)
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 border-t border-gray-400 bg-white">
      <div className="mx-auto max-w-4xl px-6 py-6">
        {!expanded ? (
          <button
            onClick={() => setExpanded(true)}
            className="border border-gray-400 bg-white px-4 py-2 text-sm text-gray-800 hover:bg-gray-100"
          >
            Stage {activeStepIndex + 1}/{activeSteps.length}
          </button>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center gap-8">
              {activeSteps.map((step, index) => (
                <div key={step.route} className="flex items-center gap-3">
                  <button
                    onClick={() => handleStepClick(index)}
                    className={`flex h-8 w-8 items-center justify-center ${
                      index === activeStepIndex ? 'bg-gray-900' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to step ${index + 1}: ${step.label}`}
                  />
                  <span className="text-sm text-gray-800">{step.label}</span>
                  {index < activeSteps.length - 1 && <span className="text-gray-400">→</span>}
                </div>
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
    </div>
  )
}
