type DividerProps = {
  label?: string
}

export function Divider({ label }: DividerProps) {
  if (!label) {
    return <hr className="border-t border-gray-400" />
  }

  return (
    <div className="flex items-center gap-3">
      <hr className="flex-1 border-t border-gray-400" />
      <span className="text-xs text-gray-800">{label}</span>
      <hr className="flex-1 border-t border-gray-400" />
    </div>
  )
}
