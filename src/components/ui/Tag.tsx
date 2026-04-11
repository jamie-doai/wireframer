type TagProps = {
  label: string
  onRemove?: () => void
}

export function Tag({ label, onRemove }: TagProps) {
  return (
    <div className="inline-flex items-center gap-1 border border-gray-400 bg-gray-100 px-2 py-1 text-xs text-gray-800">
      <span>{label}</span>
      {onRemove && (
        <button onClick={onRemove} className="ml-1 text-gray-800 hover:font-bold">
          ×
        </button>
      )}
    </div>
  )
}
