type TooltipProps = {
  label: string
  children: React.ReactNode
}

export function Tooltip({ label, children }: TooltipProps) {
  return (
    <div className="relative inline-block">
      {children}
      <div className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap border border-gray-400 bg-gray-100 px-2 py-1 text-xs text-gray-800">
        {label}
      </div>
    </div>
  )
}
