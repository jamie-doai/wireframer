type IconPlaceholderProps = {
  width?: number
  height?: number
  label?: string
  className?: string
}

export function IconPlaceholder({ width = 24, height = 24, label, className }: IconPlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center bg-gray-300 text-xs font-medium text-gray-800 ${className || ''}`}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      {label}
    </div>
  )
}
