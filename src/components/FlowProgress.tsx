import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import mermaid from 'mermaid'
import { usePrototype } from '../context/PrototypeContext'

type FlowProgressProps = {
  onOpenFlowViewer?: () => void
}

export function FlowProgress({ onOpenFlowViewer }: FlowProgressProps) {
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

  // Render Mermaid diagram and wire up interactivity
  useEffect(() => {
    const diagram = activeFlow?.diagram
    if (!expanded || !diagram || !containerRef.current) return

    const renderDiagram = async () => {
      const uniqueId = `mermaid-fp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      try {
        const { svg } = await mermaid.render(uniqueId, diagram)
        if (!containerRef.current) return
        containerRef.current.innerHTML = svg

        const svgEl = containerRef.current.querySelector('svg')
        if (!svgEl) return

svgEl.querySelectorAll('g.node').forEach((nodeEl) => {
  const labelText =
    nodeEl.querySelector('.nodeLabel')?.textContent?.trim() ||
    nodeEl.querySelector('text')?.textContent?.trim()

  const stepIndex = activeSteps.findIndex((s) => s.label === labelText)
  if (stepIndex === -1) return

  if (stepIndex === activeStepIndex) {
    const rect = nodeEl.querySelector('rect') as SVGElement | null
    if (rect) rect.style.fill = '#1f2937'
    const lbl = nodeEl.querySelector('.nodeLabel') as HTMLElement | null
    if (lbl) lbl.style.color = '#ffffff'
  } else {
    if (nodeEl instanceof SVGGElement) {
      nodeEl.style.cursor = 'pointer'
      nodeEl.addEventListener('click', () => {
        if (stepIndex >= 0 && stepIndex < activeSteps.length) {
          goToStep(stepIndex)
          navigate(activeSteps[stepIndex].route)
        }
      })
    }
  }
})
      } catch (err) {
        console.error('Mermaid render error:', err)
      }
    }

    renderDiagram()
  }, [expanded, activeFlow?.diagram, activeStepIndex, activeSteps, navigate, goToStep])

  const isHidden = !activeFlowId || location.pathname === '/'

  if (isHidden) {
    return null
  }

  return (
    <div className="fixed bottom-20 right-4 z-40">
      {!expanded ? (
        <button
          onClick={() => onOpenFlowViewer?.()}
          className="border border-gray-400 bg-white px-4 py-1.5 text-xs text-gray-800 hover:bg-gray-100"
        >
          Stage {activeStepIndex + 1}/{activeSteps.length}
        </button>
      ) : (
        <div className="fixed bottom-14 right-4 z-50 w-96 border border-gray-400 bg-white">
          <div className="flex items-center justify-between border-b border-gray-400 p-3">
            <h3 className="text-sm font-medium text-gray-800">{activeFlow?.title}</h3>
            <button
              onClick={() => setExpanded(false)}
              className="text-sm text-gray-800 hover:underline"
            >
              ×
            </button>
          </div>
          <div className="p-3">
            <div ref={containerRef} className="flex items-center justify-center" />
          </div>
        </div>
      )}
    </div>
  )
}
