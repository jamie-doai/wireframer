import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { HotkeyPanel } from './panels/HotkeyPanel'
import { PresentationWorkspace, type PresentationWorkspaceTab } from './panels/PresentationWorkspace'
import { useHotkeys } from './hooks/useHotkeys'
import { usePageTracking } from './hooks/usePageTracking'
import { usePrototype } from './context/PrototypeContext'

export function App() {
  const [hotkeyPanelOpen, setHotkeyPanelOpen] = useState(false)
  const [workspaceOpen, setWorkspaceOpen] = useState(false)
  const [workspaceTab, setWorkspaceTab] = useState<PresentationWorkspaceTab>('notes')
  const { activeFlow, activeFlowId, activeStepIndex, activeSteps, goToStep } = usePrototype()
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

  const toggleWorkspace = (tab: PresentationWorkspaceTab) => {
    if (workspaceOpen && workspaceTab === tab) {
      setWorkspaceOpen(false)
      return
    }

    setWorkspaceTab(tab)
    setWorkspaceOpen(true)
  }

  const closeAllPanels = () => {
    setHotkeyPanelOpen(false)
    setWorkspaceOpen(false)
  }

  useHotkeys({
    toggleHotkeyPanel: () => setHotkeyPanelOpen((prev) => !prev),
    toggleNotesPanel: () => toggleWorkspace('notes'),
    toggleFlowViewer: () => toggleWorkspace('flow'),
    toggleConfigPanel: () => toggleWorkspace('config'),
    closeAllPanels,
    nextStep: handleNextStep,
    prevStep: handlePrevStep,
  })

  const location = useLocation()
  const isFlowProgressHidden = !activeFlowId || location.pathname === '/'

  return (
    <>
      <Outlet />
      {!isFlowProgressHidden && (
        <div className="fixed bottom-4 right-4 z-[60]">
          <button
            onClick={() => toggleWorkspace('flow')}
            className="border border-gray-400 bg-white px-4 py-2 text-xs text-gray-800 hover:bg-gray-100"
          >
            {workspaceOpen ? 'Close' : `Stage ${activeStepIndex + 1}/${activeSteps.length}`}
          </button>
        </div>
      )}
      <HotkeyPanel open={hotkeyPanelOpen} onClose={() => setHotkeyPanelOpen(false)} />
      {workspaceOpen && (
        <PresentationWorkspace
          open={workspaceOpen}
          activeTab={workspaceTab}
          onClose={() => setWorkspaceOpen(false)}
          onTabChange={(tab) => {
            setWorkspaceTab(tab)
            setWorkspaceOpen(true)
          }}
        />
      )}
    </>
  )
}
