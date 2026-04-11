import type { ReactNode } from 'react'

export const meta = {
  category: 'sidebar',
  label: 'Collapsible nav with section groups',
}

type NavItem = {
  label: string
}

type NavSection = {
  title: string
  items: NavItem[]
  open?: boolean
}

type SidebarBProps = {
  sections: NavSection[]
  children: ReactNode
}

export function SidebarB({ sections, children }: SidebarBProps) {
  return (
    <div className="flex min-h-screen">
      <div className="w-48 border-r border-gray-400 bg-white p-4">
        <div className="space-y-4">
          {sections.map((section, sidx) => (
            <div key={sidx}>
              <p className="px-2 text-xs font-medium text-gray-600">{section.title}</p>
              {section.open && (
                <div className="mt-2 space-y-1">
                  {section.items.map((item, iidx) => (
                    <button
                      key={iidx}
                      className="w-full px-2 py-1.5 text-left text-xs text-gray-800 hover:bg-gray-100"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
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

export default SidebarB
