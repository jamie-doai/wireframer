import { Button } from '../../ui/Button'

type ModalAProps = {
  open: boolean
  title: string
  body: string
  onConfirm: () => void
  onCancel: () => void
  confirmLabel?: string
  cancelLabel?: string
}

export function ModalA({
  open,
  title,
  body,
  onConfirm,
  onCancel,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
}: ModalAProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div className="w-96 border border-gray-400 bg-white p-6">
        <h2 className="text-lg font-medium text-gray-800">{title}</h2>
        <p className="mt-3 text-gray-800">{body}</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  )
}

export const meta = {
  category: 'modal',
  label: 'Confirmation dialog',
}

export default ModalA
