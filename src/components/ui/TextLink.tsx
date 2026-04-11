import { Link } from 'react-router-dom'

type TextLinkProps = {
  href: string
  children: React.ReactNode
  target?: string
  className?: string
}

export function TextLink({ href, children, target, className }: TextLinkProps) {
  const baseClass = `text-gray-800 underline underline-offset-2 hover:opacity-80 ${className || ''}`

  if (href.startsWith('http://') || href.startsWith('https://')) {
    return (
      <a href={href} target={target} className={baseClass}>
        {children}
      </a>
    )
  }

  return (
    <Link to={href} className={baseClass}>
      {children}
    </Link>
  )
}
