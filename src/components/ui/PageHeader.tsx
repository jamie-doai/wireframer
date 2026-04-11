import { Button } from './Button'

type PageHeaderProps = {
  title: string
  subtitle?: string
  action?: {
    label: string
    href: string
  }
}

export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <div className="mb-8 flex items-baseline justify-between border-b border-gray-400 pb-4">
      <div>
        <h1 className="text-2xl font-medium text-gray-800">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-gray-800">{subtitle}</p>}
      </div>
      {action && <Button href={action.href}>{action.label}</Button>}
    </div>
  )
}
