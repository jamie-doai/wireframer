import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import mermaid from 'mermaid'
import { usePrototype } from '../context/PrototypeContext'

export function FlowProgress() {
  const { activeFlowId, activeFlow, activeStepIndex, activeSteps, goToStep } = usePrototype()
  const containerRef = useRef<HTMLDivElement>(null)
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

  // Render Mermaid diagram when panel opens
  useEffect(() => {
    const diagram = activeFlow?.diagram
    if (!expanded || !diagram || !containerRef.current) return

    const uniqueId = `mermaid-fp-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
    containerRef.current.innerHTML = ''
    const div = document.createElement('div')
    div.id = uniqueId
    div.className = 'mermaid'
    div.textContent = diagram
    containerRef.current.appendChild(div)

    mermaid.run().catch((err) => console.error('Mermaid render error:', err))
  }, [expanded, activeFlow?.diagram])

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
        <div className="fixed bottom-14 right-4 z-50 w-80 border border-gray-400 bg-white">
          <div className="flex items-center justify-between border-b border-gray-400 p-3">
            <h3 className="text-sm font-medium text-gray-800">{activeFlow?.title}</h3>
            <button
              onClick={() => setExpanded(false)}
              className="text-sm text-gray-800 hover:underline"
            >
              ×
            </button>
          </div>
          <div className="border-b border-gray-400 p-3">
            <div ref={containerRef} className="flex items-center justify-center" />
          </div>
          <div className="flex flex-col gap-1 p-3">
            {activeSteps.map((step, index) => (
              <button
                key={step.route}
                onClick={() => handleStepClick(index)}
                className={`text-left text-xs px-2 py-1.5 ${
                  index === activeStepIndex ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'
                } hover:bg-gray-200`}
              >
                {step.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
