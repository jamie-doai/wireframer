type BadgeProps = {
  variant?: 'default' | 'outline' | 'pill'
  children: React.ReactNode
}

const variantStyles = {
  default: 'bg-gray-200 text-gray-800',
  outline: 'border border-gray-400 bg-white text-gray-800',
  pill: 'rounded-full bg-gray-200 text-gray-800',
}

export function Badge({ variant = 'default', children }: BadgeProps) {
  return <span className={`inline-block px-2 py-1 text-xs font-medium ${variantStyles[variant]}`}>{children}</span>
}
