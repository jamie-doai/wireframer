import type { ReactNode } from 'react'

export const meta = {
  category: 'layout',
  label: 'Centered panel, no nav',
}

type LayoutCenteredProps = {
  children: ReactNode
}

export function LayoutCentered({ children }: LayoutCenteredProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="w-full max-w-md px-6">{children}</div>
    </div>
  )
}

export default LayoutCentered
