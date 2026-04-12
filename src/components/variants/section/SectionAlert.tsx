import { useState } from 'react'

export const meta = {
  category: 'section',
  label: 'Alert banner with message and dismiss',
}

type AlertType = 'info' | 'warning' | 'success' | 'error'

type SectionAlertProps = {
  type?: AlertType
  title: string
  message?: string
  dismissible?: boolean
}

const typeStyles: Record<AlertType, string> = {
  info: 'border-gray-400 bg-gray-100',
  warning: 'border-gray-400 bg-gray-200',
  success: 'border-gray-400 bg-gray-100',
  error: 'border-gray-400 bg-gray-300',
}

const typeLabels: Record<AlertType, string> = {
  info: 'Info',
  warning: 'Warning',
  success: 'Success',
  error: 'Error',
}

export function SectionAlert({
  type = 'info',
  title,
  message,
  dismissible = true,
}: SectionAlertProps) {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div className={`flex items-start justify-between border px-4 py-3 ${typeStyles[type]}`}>
      <div>
        <p className="text-sm font-medium text-gray-800">
          <span className="mr-2 text-xs uppercase tracking-wide text-gray-800">
            {typeLabels[type]}
          </span>
          {title}
        </p>
        {message && <p className="mt-1 text-sm text-gray-800">{message}</p>}
      </div>
      {dismissible && (
        <button
          onClick={() => setDismissed(true)}
          className="ml-4 text-gray-800 hover:text-gray-800"
          aria-label="Dismiss"
        >
          ✕
        </button>
      )}
    </div>
  )
}

export default SectionAlert
