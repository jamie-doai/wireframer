import { Link } from 'react-router-dom'
import type { Variant, Size } from './types'

type ButtonProps = {
  variant?: Variant
  size?: Size
  href?: string
  onClick?: () => void
  children: React.ReactNode
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-gray-900 text-white',
  secondary: 'border border-gray-400 bg-white text-gray-800',
  ghost: 'text-gray-800 underline',
}

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  children,
  disabled,
  type = 'button',
}: ButtonProps) {
  const baseClass = `inline-block font-medium transition disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${sizeStyles[size]}`

  if (href) {
    return (
      <Link to={href} className={baseClass}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClass}>
      {children}
    </button>
  )
}
