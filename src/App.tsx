import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { HotkeyPanel } from './panels/HotkeyPanel'
import { useHotkeys } from './hooks/useHotkeys'

export function App() {
  const [hotkeyPanelOpen, setHotkeyPanelOpen] = useState(false)

  useHotkeys({
    toggleHotkeyPanel: () => setHotkeyPanelOpen((prev) => !prev),
  })

  return (
    <>
      <Outlet />
      <HotkeyPanel open={hotkeyPanelOpen} onClose={() => setHotkeyPanelOpen(false)} />
    </>
  )
}
