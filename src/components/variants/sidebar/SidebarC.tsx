import type { ReactNode } from 'react'

export const meta = {
  category: 'sidebar',
  label: 'Compact sidebar with icons only',
}

type NavItem = {
  icon: string
  active?: boolean
}

type SidebarCProps = {
  items: NavItem[]
  children: ReactNode
}

export function SidebarC({ items, children }: SidebarCProps) {
  return (
    <div className="flex min-h-screen">
      <div className="w-16 border-r border-gray-400 bg-white p-2">
        <div className="space-y-2">
          {items.map((item, idx) => (
            <button
              key={idx}
              className={`w-full px-3 py-3 text-center text-xs ${
                item.active
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {item.icon}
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

export default SidebarC
