import type { ReactNode } from 'react'

export const meta = {
  category: 'layout',
  label: 'Top nav + left sidebar + main',
}

type LayoutDashboardProps = {
  nav: ReactNode
  sidebar: ReactNode
  children: ReactNode
}

export function LayoutDashboard({ nav, sidebar, children }: LayoutDashboardProps) {
  return (
    <div className="min-h-screen bg-white">
      {nav}
      <div className="flex">
        <div className="w-48 border-r border-gray-400">{sidebar}</div>
        <main className="flex-1 px-6 py-8">{children}</main>
      </div>
    </div>
  )
}

export default LayoutDashboard
