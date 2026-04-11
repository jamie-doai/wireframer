type ProgressBarProps = {
  value: number
  label?: string
}

export function ProgressBar({ value, label }: ProgressBarProps) {
  const percentage = Math.max(0, Math.min(100, value))

  return (
    <div>
      {label && <p className="mb-1 text-xs font-medium text-gray-800">{label}</p>}
      <div className="border border-gray-400 bg-white">
        <div
          style={{ width: `${percentage}%` }}
          className="h-6 bg-gray-900 transition-all"
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  )
}
