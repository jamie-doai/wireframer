import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { HotkeyPanel } from './panels/HotkeyPanel'
import { NotesPanel } from './panels/NotesPanel'
import { FlowViewer } from './panels/FlowViewer'
import { DevPanel } from './panels/DevPanel'
import { FlowProgress } from './components/FlowProgress'
import { useHotkeys } from './hooks/useHotkeys'
import { usePageTracking } from './hooks/usePageTracking'
import { usePrototype } from './context/PrototypeContext'

export function App() {
  const [hotkeyPanelOpen, setHotkeyPanelOpen] = useState(false)
  const [notesPanelOpen, setNotesPanelOpen] = useState(false)
  const [flowViewerOpen, setFlowViewerOpen] = useState(false)
  const [devPanelOpen, setDevPanelOpen] = useState(false)
  const { activeFlow, activeStepIndex, goToStep } = usePrototype()
  const navigate = useNavigate()

  usePageTracking()

  const handleNextStep = () => {
    if (activeFlow && activeStepIndex < activeFlow.steps.length - 1) {
      const nextIndex = activeStepIndex + 1
      goToStep(nextIndex)
      navigate(activeFlow.steps[nextIndex].route)
    }
  }

  const handlePrevStep = () => {
    if (activeStepIndex > 0) {
      const prevIndex = activeStepIndex - 1
      goToStep(prevIndex)
      navigate(activeFlow!.steps[prevIndex].route)
    }
  }

  const toggleDevPanel = () => {
    setDevPanelOpen((prev) => !prev)
  }

  const closeAllPanels = () => {
    setHotkeyPanelOpen(false)
    setNotesPanelOpen(false)
    setFlowViewerOpen(false)
    setDevPanelOpen(false)
  }

  useHotkeys({
    toggleHotkeyPanel: () => setHotkeyPanelOpen((prev) => !prev),
    toggleNotesPanel: () => setNotesPanelOpen((prev) => !prev),
    toggleFlowViewer: () => setFlowViewerOpen((prev) => !prev),
    toggleDevPanel,
    closeAllPanels,
    nextStep: handleNextStep,
    prevStep: handlePrevStep,
  })

  return (
    <>
      <Outlet />
      <FlowProgress onOpenFlowViewer={() => setFlowViewerOpen(true)} />
      <HotkeyPanel open={hotkeyPanelOpen} onClose={() => setHotkeyPanelOpen(false)} />
      <NotesPanel open={notesPanelOpen} onClose={() => setNotesPanelOpen(false)} />
      <FlowViewer open={flowViewerOpen} onClose={() => setFlowViewerOpen(false)} />
       <DevPanel
         open={devPanelOpen}
         onToggleHotkeys={() => setHotkeyPanelOpen((prev) => !prev)}
         onToggleNotes={() => setNotesPanelOpen((prev) => !prev)}
         onToggleFlowViewer={() => setFlowViewerOpen((prev) => !prev)}
         onToggleDevPanel={toggleDevPanel}
       />
    </>
  )
}
