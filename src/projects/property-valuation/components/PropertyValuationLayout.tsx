import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import data from '../data/property-valuation.json'

type PropertyValuationLayoutProps = {
  sectionSidebar?: ReactNode
  children: ReactNode
}

export function PropertyValuationLayout({ sectionSidebar, children }: PropertyValuationLayoutProps) {
  const nav = data.navigation

  return (
    <div className="flex min-h-screen bg-white">
      {/* Main Navigation Sidebar (NavC style) - Fixed */}
      <nav className="fixed left-0 top-0 h-screen w-48 flex-col border-r border-gray-400 bg-white p-6">
        <div className="border-b border-gray-400 pb-6">
          <span className="font-medium text-gray-800">{nav.logo}</span>
        </div>
        <ul className="flex flex-1 flex-col gap-3 py-6">
          {nav.primary.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                className="text-sm text-gray-800 underline-offset-2 hover:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="border-t border-gray-400 pt-3 text-xs font-medium text-gray-800">
          {nav.username}
        </div>
      </nav>

      {/* Section Sidebar (if provided) - Fixed */}
      {sectionSidebar && (
        <div className="fixed left-48 top-0 h-screen w-64 overflow-y-auto border-r border-gray-400 bg-white">
          {sectionSidebar}
        </div>
      )}

      {/* Main Content - Scrollable with margin for fixed sidebars */}
      <main
        className={`min-h-screen flex-1 overflow-y-auto px-6 py-8 ${
          sectionSidebar ? 'ml-[28rem]' : 'ml-48'
        }`}
      >
        {children}
      </main>
    </div>
  )
}
