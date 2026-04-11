import type { ReactNode } from 'react'
import { Button } from '../../ui/Button'

type ModalCProps = {
  open: boolean
  title: string
  children: ReactNode
  onSubmit: () => void
  onCancel: () => void
  submitLabel?: string
  cancelLabel?: string
}

export function ModalC({
  open,
  title,
  children,
  onSubmit,
  onCancel,
  submitLabel = 'Submit',
  cancelLabel = 'Cancel',
}: ModalCProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div className="w-96 border border-gray-400 bg-white p-6">
        <h2 className="text-lg font-medium text-gray-800">{title}</h2>
        <div className="mt-4">
          {children}
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button onClick={onSubmit}>{submitLabel}</Button>
        </div>
      </div>
    </div>
  )
}

export const meta = {
  category: 'modal',
  label: 'Form modal with submit and cancel',
}

export default ModalC
