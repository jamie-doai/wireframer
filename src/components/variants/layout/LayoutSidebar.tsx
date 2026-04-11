import type { ReactNode } from 'react'

export const meta = {
  category: 'layout',
  label: 'Fixed left sidebar + main',
}

type LayoutSidebarProps = {
  nav: ReactNode
  sidebar: ReactNode
  children: ReactNode
}

export function LayoutSidebar({ nav, sidebar, children }: LayoutSidebarProps) {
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

export default LayoutSidebar
