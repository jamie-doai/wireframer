import type { ReactNode } from 'react'

export const meta = {
  category: 'modal',
  label: 'Side drawer panel',
}

type DrawerAProps = {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  side?: 'left' | 'right'
}

export function DrawerA({ open, title, onClose, children, side = 'right' }: DrawerAProps) {
  if (!open) return null

  return (
    <>
      <div
        className="fixed inset-0 z-20 bg-gray-800 bg-opacity-50"
        onClick={onClose}
      />
      <div
        className={`fixed inset-y-0 z-30 flex w-80 flex-col border-gray-400 bg-white ${
          side === 'right' ? 'right-0 border-l' : 'left-0 border-r'
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-400 px-4 py-3">
          <h2 className="font-medium text-gray-800">{title}</h2>
          <button onClick={onClose} className="text-gray-800" aria-label="Close drawer">
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
      </div>
    </>
  )
}

export default DrawerA
