type AlertProps = {
  type: 'info' | 'success' | 'warning' | 'error'
  children: React.ReactNode
}

const typePrefix = {
  info: 'Info:',
  success: 'Success:',
  warning: 'Warning:',
  error: 'Error:',
}

export function Alert({ type, children }: AlertProps) {
  return (
    <div className="border border-gray-400 bg-gray-100 px-4 py-3 text-sm text-gray-800">
      <strong>{typePrefix[type]}</strong> {children}
    </div>
  )
}
