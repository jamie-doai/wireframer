import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
import notesData from '../data/notes.json'

type NotesPanelProps = {
  open: boolean
  onClose: () => void
}

export function NotesPanel({ open, onClose }: NotesPanelProps) {
  const location = useLocation()
  const routeNotes = notesData[location.pathname as keyof typeof notesData]
  const overlayEl = document.getElementById('overlay')

  if (!open || !overlayEl) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800 bg-opacity-50" onClick={onClose}>
      <div className="w-96 border border-gray-400 bg-white p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-medium text-gray-800">Notes</h2>
          <button onClick={onClose} className="text-xs text-gray-800 hover:underline">
            close
          </button>
        </div>
        {routeNotes && routeNotes.length > 0 ? (
          <ul className="space-y-3">
            {routeNotes.map((note, idx) => (
              <li key={idx} className="text-sm text-gray-800">
                <span className="mr-2 font-medium text-gray-600">{idx + 1}.</span>
                {note}
              </li>
            ))}
          </ul>
        ) : (
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-800">No notes for this screen.</p>
            <p className="text-sm text-gray-800">
              Warning: this route does not have any presentation notes yet.
            </p>
          </div>
        )}
      </div>
    </div>,
    overlayEl,
  )
}
