import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { HotkeyPanel } from './panels/HotkeyPanel'
import { NotesPanel } from './panels/NotesPanel'
import { FlowViewer } from './panels/FlowViewer'
import { DevPanel } from './panels/DevPanel'
import { FlowProgress } from './components/FlowProgress'
import { useHotkeys } from './hooks/useHotkeys'
import { usePageTracking } from './hooks/usePageTracking'

export function App() {
  const [hotkeyPanelOpen, setHotkeyPanelOpen] = useState(false)
  const [notesPanelOpen, setNotesPanelOpen] = useState(false)
  const [flowViewerOpen, setFlowViewerOpen] = useState(false)

  usePageTracking()

  useHotkeys({
    toggleHotkeyPanel: () => setHotkeyPanelOpen((prev) => !prev),
    toggleNotesPanel: () => setNotesPanelOpen((prev) => !prev),
    toggleFlowViewer: () => setFlowViewerOpen((prev) => !prev),
  })

  return (
    <>
      <Outlet />
      <FlowProgress />
      <HotkeyPanel open={hotkeyPanelOpen} onClose={() => setHotkeyPanelOpen(false)} />
      <NotesPanel open={notesPanelOpen} onClose={() => setNotesPanelOpen(false)} />
      <FlowViewer open={flowViewerOpen} onClose={() => setFlowViewerOpen(false)} />
      <DevPanel
        onToggleHotkeys={() => setHotkeyPanelOpen((prev) => !prev)}
        onToggleNotes={() => setNotesPanelOpen((prev) => !prev)}
        onToggleFlowViewer={() => setFlowViewerOpen((prev) => !prev)}
      />
    </>
  )
}
