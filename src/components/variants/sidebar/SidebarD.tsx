import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

export const meta = {
  category: 'sidebar',
  label: 'Full height sidebar with header, primary nav, and footer actions',
}

type NavItem = {
  label: string
  href: string
  icon?: string
}

type SidebarDProps = {
  logo: string
  primary: NavItem[]
  secondary?: NavItem[]
  children: ReactNode
}

export function SidebarD({ logo, primary, secondary, children }: SidebarDProps) {
  return (
    <div className="flex min-h-screen">
      <div className="w-45 bg-gray-100 border-r border-gray-400 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-400">
          <h1 className="text-xl font-bold text-gray-800">{logo}</h1>
        </div>

        {/* Primary Navigation */}
        <div className="flex-1 p-4">
          <nav className="space-y-1">
            {primary.map((item, idx) => {
              const isActive = item.href !== '#'
              return item.href === '#' ? (
                <button
                  key={idx}
                  className="w-full px-4 py-3 text-left text-sm text-gray-600 cursor-not-allowed"
                  disabled
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={idx}
                  to={item.href}
                  className={`block px-4 py-3 text-sm ${
                    isActive
                      ? 'bg-gray-900 text-white font-medium'
                      : 'text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Secondary Navigation (Footer) */}
        {secondary && secondary.length > 0 && (
          <div className="border-t border-gray-400">
            <nav className="p-4 space-y-1">
              {secondary.map((item, idx) => (
                <button
                  key={idx}
                  className="w-full px-4 py-3 text-left text-sm text-gray-800 hover:bg-gray-200 cursor-not-allowed"
                  disabled
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto bg-white">
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

export default SidebarD
