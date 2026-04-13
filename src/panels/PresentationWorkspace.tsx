import { createPortal } from 'react-dom'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import mermaid from 'mermaid'
import { prototype } from '../config/prototype'
import { useAnalyticsContext } from '../context/AnalyticsContext'
import { usePrototype } from '../context/PrototypeContext'
import { useVariantContext } from '../context/VariantContext'
import notesData from '../data/notes.json'

export type PresentationWorkspaceTab = 'notes' | 'flow' | 'config'

type PresentationWorkspaceProps = {
  open: boolean
  activeTab: PresentationWorkspaceTab
  onClose: () => void
  onTabChange: (tab: PresentationWorkspaceTab) => void
}

type RouteItem = {
  label: string
  route: string
  stepIndex: number | null
  notesCount: number
}

function getNotesForRoute(route: string) {
  return notesData[route as keyof typeof notesData] ?? []
}

export function PresentationWorkspace({
  open,
  activeTab,
  onClose,
  onTabChange,
}: PresentationWorkspaceProps) {
  const { activeFlow, activeStepIndex, activeSteps, goToStep } = usePrototype()
  const { activeVariants, changes, exportChanges, editMode, setEditMode } = useVariantContext()
  const { enabled: analyticsEnabled, setEnabled: setAnalyticsEnabled } = useAnalyticsContext()
  const location = useLocation()
  const navigate = useNavigate()
  const overlayEl = document.getElementById('overlay')
  const diagramRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024)

  const routeItems = useMemo<RouteItem[]>(
    () =>
      activeSteps.length > 0
        ? activeSteps.map((step, index) => ({
            label: step.label,
            route: step.route,
            stepIndex: index,
            notesCount: getNotesForRoute(step.route).length,
          }))
        : [
            {
              label: location.pathname === '/' ? 'Flow Selector' : 'Current Route',
              route: location.pathname,
              stepIndex: null,
              notesCount: getNotesForRoute(location.pathname).length,
            },
          ],
    [activeSteps, location.pathname],
  )

  const defaultSelectedRoute = useMemo(() => {
    const hasCurrentRoute = routeItems.some((item) => item.route === location.pathname)
    return hasCurrentRoute ? location.pathname : routeItems[0]?.route ?? location.pathname
  }, [routeItems, location.pathname])

  const [selectedRoute, setSelectedRoute] = useState(defaultSelectedRoute)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const selectedItem =
    routeItems.find((item) => item.route === selectedRoute) ??
    routeItems.find((item) => item.route === defaultSelectedRoute) ??
    routeItems[0] ??
    null
  const selectedNotes = selectedItem ? getNotesForRoute(selectedItem.route) : []
  const selectedLabel = selectedItem?.label ?? 'Current Route'
  const selectedNotesCount = selectedItem?.notesCount ?? 0
  const selectedRouteIsCurrent = selectedItem?.route === location.pathname
  const selectedFlowStep = selectedItem?.stepIndex !== null ? selectedItem.stepIndex + 1 : null
  const selectedStepIndex = selectedItem?.stepIndex ?? null
  const configEntries: { label: string; value: string }[] = [
    { label: 'project', value: prototype.activeProject },
    { label: 'name', value: prototype.name },
    { label: 'nav', value: prototype.nav },
    { label: 'layout', value: prototype.layout },
    { label: 'data', value: prototype.data },
    { label: 'analytics', value: String(prototype.analytics) },
    { label: 'flows', value: prototype.flows.join(', ') },
  ]

  useEffect(() => {
    if (!open || activeTab !== 'flow' || !activeFlow?.diagram || !diagramRef.current) return

    const diagram = isMobile
      ? activeFlow.diagram.replace(/graph\s+LR/, 'graph TD')
      : activeFlow.diagram

    const renderDiagram = async () => {
      const uniqueId = `workspace-flow-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

      try {
        const { svg } = await mermaid.render(uniqueId, diagram)
        if (!diagramRef.current) return

        diagramRef.current.innerHTML = svg
        const svgEl = diagramRef.current.querySelector('svg')
        if (!svgEl) return

        Array.from(svgEl.querySelectorAll('g.node')).forEach((nodeEl, nodeIndex) => {
          const labelText =
            nodeEl.querySelector('.nodeLabel')?.textContent?.trim() ||
            nodeEl.querySelector('text')?.textContent?.trim()

          let stepIndex = activeSteps.findIndex((step) => step.label === labelText)
          if (stepIndex === -1) {
            stepIndex = nodeIndex
          }

          if (stepIndex < 0 || stepIndex >= activeSteps.length || !(nodeEl instanceof SVGGElement)) return

          const rect = nodeEl.querySelector('rect') as SVGElement | null
          const textEls = nodeEl.querySelectorAll('text, tspan')

          if (stepIndex === selectedStepIndex) {
            if (rect) {
              rect.setAttribute('style', 'fill: #1f2937 !important')
            }
            textEls.forEach((el) => {
              ;(el as SVGElement).setAttribute('style', 'fill: #ffffff !important')
            })
          } else if (stepIndex === activeStepIndex) {
            if (rect) {
              rect.setAttribute('style', 'fill: #d1d5db !important')
            }
          }

          nodeEl.style.cursor = 'pointer'
          nodeEl.addEventListener('click', () => {
            const nextItem = routeItems.find((item) => item.stepIndex === stepIndex)
            if (!nextItem) return

            setSelectedRoute(nextItem.route)
            navigate(nextItem.route)
            if (nextItem.stepIndex !== null) {
              goToStep(nextItem.stepIndex)
            }
          })
        })
      } catch (error) {
        console.error('Failed to render workspace flow diagram:', error)
      }
    }

    renderDiagram()
  }, [open, activeTab, activeFlow, activeSteps, activeStepIndex, isMobile, routeItems, selectedStepIndex])

  if (!open || !overlayEl) return null

  const workspaceMeta = activeFlow
    ? `${activeFlow.title} | Step ${activeStepIndex + 1}/${activeSteps.length}`
    : 'No active flow'

  return createPortal(
    <div className="fixed inset-0 z-50 bg-gray-800 bg-opacity-50 p-0 sm:p-4" onClick={onClose}>
      <div
        className="flex h-full w-full flex-col border border-gray-400 bg-white sm:mx-auto sm:max-h-[90vh] sm:max-w-6xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-gray-400 px-4 py-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-800">Workspace</p>
              <p className="text-xs text-gray-800">
                Project: {prototype.activeProject} | {workspaceMeta}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setEditMode(!editMode)}
                className={`border px-3 py-1 text-xs ${
                  editMode
                    ? 'border-gray-400 bg-white text-gray-800 hover:bg-gray-100'
                    : 'border-gray-300 bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Edit mode: {editMode ? 'On' : 'Off'}
              </button>
              <button onClick={onClose} className="text-xs text-gray-800 hover:underline">
                close
              </button>
            </div>
          </div>

          {editMode && (
            <p className="mt-2 text-xs text-gray-800">
              Edit mode only enables variant swapping on the canvas. Notes and Flow remain read-only.
            </p>
          )}
        </div>

        <div className="border-b border-gray-400 px-4 py-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onTabChange('notes')}
              className={`border px-3 py-1 text-xs ${
                activeTab === 'notes'
                  ? 'border-gray-900 bg-gray-900 text-white'
                  : 'border-gray-400 bg-white text-gray-800 hover:bg-gray-100'
              }`}
            >
              Notes
            </button>
            <button
              onClick={() => onTabChange('flow')}
              className={`border px-3 py-1 text-xs ${
                activeTab === 'flow'
                  ? 'border-gray-900 bg-gray-900 text-white'
                  : 'border-gray-400 bg-white text-gray-800 hover:bg-gray-100'
              }`}
            >
              Flow
            </button>
            <button
              onClick={() => onTabChange('config')}
              className={`border px-3 py-1 text-xs ${
                activeTab === 'config'
                  ? 'border-gray-900 bg-gray-900 text-white'
                  : 'border-gray-400 bg-white text-gray-800 hover:bg-gray-100'
              }`}
            >
              Config
            </button>
            <span className="text-xs text-gray-800">Read-only workspace</span>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
          <div className="border-b border-gray-400 lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r">
            <div className="px-4 py-3">
              <p className="text-xs font-medium text-gray-800">Routes / Steps</p>
              <p className="mt-1 text-xs text-gray-800">
                {(activeFlow && activeFlow.title) || 'Current route context'}
              </p>
            </div>

            <div className="max-h-52 overflow-auto lg:max-h-none">
              {routeItems.map((item) => {
                const isSelected = item.route === selectedRoute
                const hasNotes = item.notesCount > 0

                return (
                  <button
                    key={item.route}
                    onClick={() => {
                      setSelectedRoute(item.route)
                      navigate(item.route)
                      if (item.stepIndex !== null) {
                        goToStep(item.stepIndex)
                      }
                    }}
                    className={`flex w-full items-center justify-between border-t border-gray-400 px-4 py-3 text-left text-sm ${
                      isSelected ? 'bg-gray-200' : 'bg-white hover:bg-gray-100'
                    }`}
                  >
                    <span className="min-w-0 flex-1 text-gray-800">
                      {item.stepIndex !== null ? `${item.stepIndex + 1}. ` : ''}
                      {item.label}
                    </span>
                    <span className="ml-3 shrink-0 text-xs text-gray-800">
                      {hasNotes ? `(${item.notesCount})` : '(0!)'}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-auto p-4 sm:p-6">
            {activeTab === 'notes' ? (
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-medium text-gray-800">Route</p>
                  <p className="mt-1 text-sm text-gray-800">{selectedItem?.route ?? location.pathname}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="border border-gray-400 bg-gray-100 p-4">
                    <p className="text-xs font-medium text-gray-800">Screen</p>
                    <p className="mt-2 text-sm text-gray-800">{selectedLabel}</p>
                  </div>
                  <div className="border border-gray-400 bg-gray-100 p-4">
                    <p className="text-xs font-medium text-gray-800">Flow step</p>
                    <p className="mt-2 text-sm text-gray-800">
                      {selectedFlowStep ? `${selectedFlowStep} of ${routeItems.length}` : 'Not in active flow'}
                    </p>
                  </div>
                  <div className="border border-gray-400 bg-gray-100 p-4">
                    <p className="text-xs font-medium text-gray-800">Notes</p>
                    <p className="mt-2 text-sm text-gray-800">
                      {selectedNotesCount > 0 ? `${selectedNotesCount} note${selectedNotesCount === 1 ? '' : 's'}` : 'Missing notes'}
                    </p>
                  </div>
                </div>

                {selectedNotes.length > 0 ? (
                  <ol className="space-y-3">
                    {selectedNotes.map((note, index) => (
                      <li key={`${selectedItem?.route}-${index}`} className="border border-gray-400 bg-white p-4 text-sm text-gray-800">
                        <span className="mr-2 font-medium text-gray-800">{index + 1}.</span>
                        {note}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <div className="border border-gray-400 bg-gray-100 p-6">
                    <p className="text-sm font-medium text-gray-800">No notes for this screen.</p>
                    <p className="mt-2 text-sm text-gray-800">
                      Warning: this route does not have any presentation notes yet.
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => onTabChange('flow')}
                    className="border border-gray-400 bg-white px-3 py-1 text-xs text-gray-800 hover:bg-gray-100"
                  >
                    Open flow tab
                  </button>
                  {selectedItem && !selectedRouteIsCurrent && (
                    <button
                      onClick={() => {
                        navigate(selectedItem.route)
                        if (selectedItem.stepIndex !== null) {
                          goToStep(selectedItem.stepIndex)
                        }
                      }}
                      className="border border-gray-400 bg-white px-3 py-1 text-xs text-gray-800 hover:bg-gray-100"
                    >
                      Go to selected step
                    </button>
                  )}
                </div>
              </div>
            ) : activeTab === 'config' ? (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {configEntries.map(({ label, value }) => (
                    <div key={label} className="border border-gray-400 bg-gray-100 p-4">
                      <p className="text-xs font-medium text-gray-800">{label}</p>
                      <p className="mt-2 break-all text-sm text-gray-800">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="border border-gray-400 bg-gray-100 p-4">
                  <p className="text-xs font-medium text-gray-800">Active variants</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {Object.entries(activeVariants).map(([category, variant]) => (
                      <div key={category} className="flex items-baseline gap-2 text-sm">
                        <span className="w-20 shrink-0 text-gray-800">{category}</span>
                        <span className="bg-white px-2 py-0.5 text-gray-800">{variant}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-gray-400 bg-gray-100 p-4">
                  <p className="text-xs font-medium text-gray-800">Variant changes</p>
                  <p className="mt-2 text-sm text-gray-800">
                    {changes.length > 0 ? `${changes.length} change${changes.length === 1 ? '' : 's'} pending export` : 'No pending changes'}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {changes.length > 0 && (
                      <button
                        onClick={exportChanges}
                        className="border border-gray-400 bg-white px-3 py-1 text-xs text-gray-800 hover:bg-gray-100"
                      >
                        Export changes
                      </button>
                    )}
                  </div>
                </div>

                <div className="border border-gray-400 bg-gray-100 p-4">
                  <p className="text-xs font-medium text-gray-800">Analytics</p>
                  <button
                    onClick={() => setAnalyticsEnabled(!analyticsEnabled)}
                    className={`mt-3 border px-3 py-1 text-xs ${
                      analyticsEnabled
                        ? 'border-gray-400 bg-white text-gray-800 hover:bg-gray-100'
                        : 'border-gray-300 bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {analyticsEnabled ? 'Enabled' : 'Disabled'}
                  </button>
                </div>
              </div>
            ) : activeFlow && activeFlow.diagram ? (
              <div className="grid min-h-full gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
                <div className="border border-gray-400 bg-white p-4">
                  <div ref={diagramRef} className="flex min-h-[18rem] items-center justify-center overflow-auto" />
                </div>

                <div className="space-y-4 border border-gray-400 bg-gray-100 p-4">
                  <div>
                    <p className="text-xs font-medium text-gray-800">Selected step</p>
                    <p className="mt-2 text-sm text-gray-800">{selectedLabel}</p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-gray-800">Route</p>
                    <p className="mt-2 text-sm text-gray-800">{selectedItem?.route ?? location.pathname}</p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-gray-800">Step</p>
                    <p className="mt-2 text-sm text-gray-800">
                      {selectedFlowStep ? `${selectedFlowStep} of ${routeItems.length}` : 'Not in active flow'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-gray-800">Notes</p>
                    <p className="mt-2 text-sm text-gray-800">
                      {selectedNotesCount > 0 ? `${selectedNotesCount} note${selectedNotesCount === 1 ? '' : 's'}` : 'Missing notes'}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      onClick={() => onTabChange('notes')}
                      className="border border-gray-400 bg-white px-3 py-1 text-xs text-gray-800 hover:bg-gray-100"
                    >
                      Open notes tab
                    </button>
                    {selectedItem && !selectedRouteIsCurrent && (
                      <button
                        onClick={() => {
                          navigate(selectedItem.route)
                          if (selectedItem.stepIndex !== null) {
                            goToStep(selectedItem.stepIndex)
                          }
                        }}
                        className="border border-gray-400 bg-white px-3 py-1 text-xs text-gray-800 hover:bg-gray-100"
                      >
                        Go to selected step
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="border border-gray-400 bg-gray-100 p-6">
                <p className="text-sm font-medium text-gray-800">No active flow.</p>
                <p className="mt-2 text-sm text-gray-800">
                  Open a prototype flow from the homepage to see the diagram and step inspector here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    overlayEl,
  )
}
