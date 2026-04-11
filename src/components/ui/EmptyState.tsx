import { Button } from './Button'

type EmptyStateProps = {
  heading: string
  subtext: string
  action?: {
    label: string
    href: string
  }
}

export function EmptyState({ heading, subtext, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-400 p-12 text-center">
      <h2 className="text-lg font-medium text-gray-800">{heading}</h2>
      <p className="mt-1 text-sm text-gray-800">{subtext}</p>
      {action && (
        <div className="mt-4">
          <Button href={action.href} size="md">
            {action.label}
          </Button>
        </div>
      )}
    </div>
  )
}
