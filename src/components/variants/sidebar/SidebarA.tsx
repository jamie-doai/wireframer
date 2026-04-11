import type { ReactNode } from 'react'

export const meta = {
  category: 'sidebar',
  label: 'Vertical nav with icons and labels',
}

type NavItem = {
  label: string
  icon: string
  active?: boolean
}

type SidebarAProps = {
  items: NavItem[]
  children: ReactNode
}

export function SidebarA({ items, children }: SidebarAProps) {
  return (
    <div className="flex min-h-screen">
      <div className="w-48 border-r border-gray-400 bg-white p-4">
        <div className="space-y-1">
          {items.map((item, idx) => (
            <button
              key={idx}
              className={`w-full px-4 py-2 text-left text-xs font-medium ${
                item.active
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-800 hover:bg-gray-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  )
}

export default SidebarA
