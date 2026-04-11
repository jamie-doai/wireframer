import type { ReactNode } from 'react'
import { Button } from '../../ui/Button'

type ModalBProps = {
  open: boolean
  title: string
  children: ReactNode
  onClose: () => void
  closeLabel?: string
}

export function ModalB({
  open,
  title,
  children,
  onClose,
  closeLabel = 'Close',
}: ModalBProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div className="w-96 border border-gray-400 bg-white p-6">
        <h2 className="text-lg font-medium text-gray-800">{title}</h2>
        <div className="mt-4">
          {children}
        </div>
        <div className="mt-6">
          <Button onClick={onClose}>
            {closeLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}

export const meta = {
  category: 'modal',
  label: 'Informational modal with content',
}

export default ModalB
