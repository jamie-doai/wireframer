import { createPortal } from 'react-dom'
import { useEffect, useRef } from 'react'
import mermaid from 'mermaid'
import { usePrototype } from '../context/PrototypeContext'

type FlowViewerProps = {
  open: boolean
  onClose: () => void
}

export function FlowViewer({ open, onClose }: FlowViewerProps) {
  const { activeFlow } = usePrototype()
  const containerRef = useRef<HTMLDivElement>(null)
  const overlayEl = document.getElementById('overlay')

  const diagram = activeFlow?.diagram

  useEffect(() => {
    if (!open || !diagram || !containerRef.current) return

    const renderDiagram = async () => {
      const uniqueId = `mermaid-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

      if (containerRef.current) {
        containerRef.current.innerHTML = ''
        const div = document.createElement('div')
        div.id = uniqueId
        div.className = 'mermaid'
        div.textContent = diagram
        containerRef.current.appendChild(div)

        try {
          await mermaid.contentLoaded()
          mermaid.run()
        } catch (error) {
          console.error('Failed to render Mermaid diagram:', error)
        }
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
