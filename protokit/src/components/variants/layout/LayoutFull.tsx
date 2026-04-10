import type { ReactNode } from 'react'

export const meta = {
  category: 'layout',
  label: 'Single column, nav slot + main slot',
}

type LayoutFullProps = {
  nav: ReactNode
  children: ReactNode
}

export function LayoutFull({ nav, children }: LayoutFullProps) {
  return (
    <div className="min-h-screen bg-white">
      {nav}
      <main className="mx-auto max-w-4xl px-6 py-8">{children}</main>
    </div>
  )
}

export default LayoutFull
