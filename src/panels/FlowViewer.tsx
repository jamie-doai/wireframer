import { createPortal } from 'react-dom'
import { useEffect, useRef } from 'react'
import mermaid from 'mermaid'
import { usePrototype } from '../context/PrototypeContext'
import { useNavigate } from 'react-router-dom'

type FlowViewerProps = {
  open: boolean
  onClose: () => void
}

export function FlowViewer({ open, onClose }: FlowViewerProps) {
  const { activeFlow, activeSteps, activeStepIndex, goToStep } = usePrototype()
  const navigate = useNavigate()
  const containerRef = useRef<HTMLDivElement>(null)
  const overlayEl = document.getElementById('overlay')

    const diagram = activeFlow?.diagram

    useEffect(() => {
      if (!open || !diagram || !containerRef.current) return

        const renderDiagram = async () => {
          const uniqueId = `mermaid-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

          try {
            const { svg } = await mermaid.render(uniqueId, diagram)
            if (containerRef.current) {
              containerRef.current.innerHTML = svg
            }
            // Add interactivity: highlight active step and enable navigation
            if (containerRef.current) {
              const svgEl = containerRef.current.querySelector('svg')
              if (svgEl) {
                const nodes = svgEl.querySelectorAll('g.node')
                nodes.forEach((nodeEl) => {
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
                    nodeEl.style.cursor = 'pointer'
                    nodeEl.addEventListener('click', () => {
                      if (stepIndex >= 0 && stepIndex < activeSteps.length) {
                        goToStep(stepIndex)
                        navigate(activeSteps[stepIndex].route)
                      }
                    })
                  }
                })
              }
            }
          } catch (error) {
            console.error('Failed to render Mermaid diagram:', error)
          }
     }

     renderDiagram()
   }, [open, diagram])

  if (!open || !diagram || !overlayEl) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800 bg-opacity-50" onClick={onClose}>
      <div
        className="max-h-96 max-w-2xl border border-gray-400 bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-medium text-gray-800">Flow Diagram</h2>
          <button onClick={onClose} className="text-xs text-gray-800 hover:underline">
            close
          </button>
        </div>
        <div ref={containerRef} className="flex items-center justify-center overflow-auto" />
      </div>
    </div>,
    overlayEl,
  )
}
