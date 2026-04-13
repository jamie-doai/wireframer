import { createPortal } from 'react-dom'

type HotkeyPanelProps = {
  open: boolean
  onClose: () => void
}

const hotkeys = [
  { key: '?', action: 'Toggle this panel' },
  { key: 'N', action: 'Open workspace on Notes' },
  { key: 'F', action: 'Open workspace on Flow' },
  { key: 'D', action: 'Open workspace on Config' },
  { key: '← →', action: 'Navigate flow steps' },
  { key: 'Esc', action: 'Close all panels' },
]

export function HotkeyPanel({ open, onClose }: HotkeyPanelProps) {
  const overlayEl = document.getElementById('overlay')

  if (!open || !overlayEl) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800 bg-opacity-50" onClick={onClose}>
      <div className="w-96 border border-gray-400 bg-white p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-medium text-gray-800">Keyboard Shortcuts</h2>
          <button onClick={onClose} className="text-xs text-gray-800 hover:underline">
            close
          </button>
        </div>
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-400">
              <th className="px-2 py-2 text-left text-xs font-medium text-gray-800">Key</th>
              <th className="px-2 py-2 text-left text-xs font-medium text-gray-800">Action</th>
            </tr>
          </thead>
          <tbody>
            {hotkeys.map((hk) => (
              <tr key={hk.key} className="border-b border-gray-400">
                <td className="px-2 py-2 text-xs font-medium text-gray-800">{hk.key}</td>
                <td className="px-2 py-2 text-xs text-gray-800">{hk.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>,
    overlayEl,
  )
}
