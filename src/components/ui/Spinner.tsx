type SpinnerProps = {
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = {
  sm: 'h-4 w-4 border',
  md: 'h-6 w-6 border-2',
  lg: 'h-8 w-8 border-2',
}

export function Spinner({ size = 'md' }: SpinnerProps) {
  return <div className={`animate-spin rounded-full border-gray-400 border-t-gray-800 ${sizeMap[size]}`} />
}
