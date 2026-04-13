import { useEffect } from 'react'

type HotkeyHandlers = {
  toggleHotkeyPanel: () => void
  toggleNotesPanel: () => void
  toggleFlowViewer: () => void
  toggleConfigPanel: () => void
  closeAllPanels: () => void
  nextStep?: () => void
  prevStep?: () => void
}

export function useHotkeys(handlers: Partial<HotkeyHandlers>) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)
      if (isInput) return

      if (e.key === '?') {
        e.preventDefault()
        handlers.toggleHotkeyPanel?.()
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault()
        handlers.toggleNotesPanel?.()
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault()
        handlers.toggleFlowViewer?.()
      } else if (e.key.toLowerCase() === 'd') {
        e.preventDefault()
        handlers.toggleConfigPanel?.()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        handlers.nextStep?.()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        handlers.prevStep?.()
      } else if (e.key === 'Escape') {
        e.preventDefault()
        handlers.closeAllPanels?.()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handlers])
}
