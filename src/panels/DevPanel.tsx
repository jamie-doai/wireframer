import { useState } from 'react'
import { createPortal } from 'react-dom'
import { prototype } from '../config/prototype'
import { useAnalyticsContext } from '../context/AnalyticsContext'
import { useVariantContext } from '../context/VariantContext'

type DevPanelProps = {
  open: boolean
  onToggleHotkeys?: () => void
  onToggleNotes?: () => void
  onToggleFlowViewer?: () => void
  onToggleDevPanel?: () => void
}

export function DevPanel({ onToggleHotkeys, onToggleNotes, onToggleFlowViewer, onToggleDevPanel }: DevPanelProps) {
  const [open, setOpen] = useState(false)
  const { enabled: analyticsEnabled, setEnabled: setAnalyticsEnabled } = useAnalyticsContext()
  const { activeVariants, changes, exportChanges, editMode, setEditMode } = useVariantContext()

  const entries: { label: string; value: string }[] = [
    { label: 'name', value: prototype.name },
    { label: 'nav', value: prototype.nav },
    { label: 'layout', value: prototype.layout },
    { label: 'data', value: prototype.data },
    { label: 'analytics', value: String(prototype.analytics) },
    { label: 'flows', value: prototype.flows.join(', ') },
  ]

  return createPortal(
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="max-h-screen border border-gray-400 bg-white overflow-y-auto flex flex-col">
          <div className="border-b border-gray-400 px-3 py-2">
            <span className="text-xs font-medium text-gray-800">Active config</span>
          </div>
          <ul className="space-y-1 p-3">
            {entries.map(({ label, value }) => (
              <li key={label} className="flex items-baseline gap-2 text-xs">
                <span className="w-16 shrink-0 text-gray-800">{label}</span>
                <span className="bg-gray-100 px-2 py-0.5 text-gray-800">{value}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-gray-400 p-3">
            <p className="mb-2 text-xs font-medium text-gray-800">Active variants</p>
            <ul className="space-y-1 mb-3">
              {Object.entries(activeVariants).map(([category, variant]) => (
                <li key={category} className="flex items-baseline gap-2 text-xs">
                  <span className="w-16 shrink-0 text-gray-800">{category}</span>
                  <span className="bg-gray-100 px-2 py-0.5 text-gray-800">{variant}</span>
                </li>
              ))}
            </ul>
            {changes.length > 0 && (
              <button
                onClick={exportChanges}
                className="w-full border border-gray-400 bg-white px-2 py-1 text-xs text-gray-800 hover:bg-gray-100"
              >
                Export changes
              </button>
            )}
          </div>
          <div className="border-t border-gray-400 p-3">
            <p className="mb-2 text-xs font-medium text-gray-800">Panels</p>
            <div className="flex flex-wrap gap-2">
              {onToggleHotkeys && (
                <button
                  onClick={onToggleHotkeys}
                  className="border border-gray-400 bg-white px-2 py-1 text-xs text-gray-800 hover:bg-gray-100"
                >
                  Hotkeys (?)
                </button>
              )}
              {onToggleNotes && (
                <button
                  onClick={onToggleNotes}
                  className="border border-gray-400 bg-white px-2 py-1 text-xs text-gray-800 hover:bg-gray-100"
                >
                  Notes (N)
                </button>
              )}
              {onToggleFlowViewer && (
                <button
                  onClick={onToggleFlowViewer}
                  className="border border-gray-400 bg-white px-2 py-1 text-xs text-gray-800 hover:bg-gray-100"
                >
                  Flow (F)
                </button>
              )}
            </div>
          </div>
          <div className="border-t border-gray-400 p-3">
            <p className="mb-2 text-xs font-medium text-gray-800">Edit mode</p>
            <button
              onClick={() => setEditMode(!editMode)}
              className={`border px-2 py-1 text-xs ${
                editMode
                  ? 'border-gray-400 bg-white text-gray-800 hover:bg-gray-100'
                  : 'border-gray-300 bg-gray-100 text-gray-600'
              }`}
            >
              {editMode ? 'Enabled' : 'Disabled'}
            </button>
          </div>
          <div className="border-t border-gray-400 p-3">
            <p className="mb-2 text-xs font-medium text-gray-800">Analytics</p>
            <button
              onClick={() => setAnalyticsEnabled(!analyticsEnabled)}
              className={`border px-2 py-1 text-xs ${
                analyticsEnabled
                  ? 'border-gray-400 bg-white text-gray-800 hover:bg-gray-100'
                  : 'border-gray-300 bg-gray-100 text-gray-600'
              }`}
            >
              {analyticsEnabled ? 'Enabled' : 'Disabled'}
            </button>
          </div>
          <div className="border-t border-gray-400 p-3 text-center">
            <button
              onClick={() => setOpen(false)}
              className="text-xs text-gray-800 hover:underline"
            >
              close
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="border border-gray-400 bg-white px-3 py-1.5 text-xs text-gray-800 hover:bg-gray-100"
        >
          dev
        </button>
      )}
    </div>,
    document.getElementById('overlay')!,
  )
}
