import { createPortal } from 'react-dom'
import { useEffect, useRef, useState } from 'react'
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
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  // Update mobile state on resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const getDiagramForViewport = (diagramStr: string | undefined) => {
    if (!diagramStr) return diagramStr
    // On mobile/vertical viewports, use top-down layout; on desktop, use left-right
    if (isMobile) {
      // Convert graph LR to graph TD for vertical display on mobile
      return diagramStr.replace(/graph\s+LR/, 'graph TD')
    }
    return diagramStr
  }

  const diagram = getDiagramForViewport(activeFlow?.diagram)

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
                Array.from(nodes).forEach((nodeEl, nodeIndex) => {
                  // Try to match by label text first
                  const labelText =
                    nodeEl.querySelector('.nodeLabel')?.textContent?.trim() ||
                    nodeEl.querySelector('text')?.textContent?.trim()
                  let stepIndex = activeSteps.findIndex((s) => s.label === labelText)

                  // Fallback: use node index if label matching fails
                  if (stepIndex === -1) {
                    stepIndex = nodeIndex
                  }

                  if (stepIndex < 0 || stepIndex >= activeSteps.length) return

                  if (stepIndex === activeStepIndex) {
                    // Highlight active step: dark background, white text
                    const rect = nodeEl.querySelector('rect') as SVGElement | null
                    if (rect) {
                      rect.setAttribute('style', 'fill: #1f2937 !important')
                    }
                    // Set all text elements to white
                    const textEls = nodeEl.querySelectorAll('text, tspan')
                    textEls.forEach((el) => {
                      (el as SVGElement).setAttribute('style', 'fill: #ffffff !important')
                    })
                  } else if (nodeEl instanceof SVGGElement) {
                    nodeEl.style.cursor = 'pointer'
                    nodeEl.addEventListener('click', () => {
                      if (stepIndex >= 0 && stepIndex < activeSteps.length) {
                        goToStep(stepIndex)
                        navigate(activeSteps[stepIndex].route)
                        onClose()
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
   }, [open, diagram, activeStepIndex, activeSteps, goToStep, navigate, onClose])

  if (!open || !diagram || !overlayEl) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800 bg-opacity-50 p-4 sm:p-0" onClick={onClose}>
      <div
        className="w-full h-full sm:h-auto sm:max-h-[85vh] sm:max-w-5xl border border-gray-400 bg-white p-6 flex flex-col overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex-shrink-0 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-medium text-gray-800">Flow Diagram</h2>
            {activeFlow && activeSteps.length > 0 && (
              <p className="text-xs text-gray-800">
                Step {activeStepIndex + 1} of {activeSteps.length} — {activeSteps[activeStepIndex]?.label}
              </p>
            )}
          </div>
          <button onClick={onClose} className="flex-shrink-0 text-xs text-gray-800 hover:underline ml-2">
            close
          </button>
        </div>
        <div ref={containerRef} className="flex-1 min-h-0 overflow-auto flex items-center justify-center" />
      </div>
    </div>,
    overlayEl,
  )
}
