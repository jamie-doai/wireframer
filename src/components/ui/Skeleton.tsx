type SkeletonProps = {
  width?: string
  height?: string
  lines?: number
  className?: string
}

export function Skeleton({ width = 'w-full', height = 'h-4', lines = 1, className }: SkeletonProps) {
  return (
    <div className={`space-y-2 ${className || ''}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className={`bg-gray-200 ${width} ${height}`} />
      ))}
    </div>
  )
}
