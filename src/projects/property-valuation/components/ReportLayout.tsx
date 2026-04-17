import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import data from '../data/property-valuation.json'

type ReportLayoutProps = {
  header: ReactNode
  sidebar: ReactNode | null
  children: ReactNode
}

export function ReportLayout({ header, sidebar, children }: ReportLayoutProps) {
  const nav = data.navigation
  const hasSidebar = sidebar !== null

  return (
    <div className="flex min-h-screen bg-white">
      {/* Main Navigation Sidebar (NavC style) - Fixed */}
      <nav className="fixed left-0 top-0 z-20 h-screen w-48 flex-col border-r border-gray-400 bg-white p-6">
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

      {/* Main Area - positioned to the right of nav */}
      <div className="ml-48 flex flex-1 flex-col">
        {/* Fixed Header */}
        <header className="fixed left-48 right-0 top-0 z-10 border-b border-gray-400 bg-white">
          {header}
        </header>

        {/* Content Area - below header */}
        <div className="mt-32 flex flex-1">
          {/* mt-32 for header height */}
          {/* Sidebar - Fixed below header (conditional) */}
          {hasSidebar && (
            <aside className="fixed bottom-0 left-48 top-32 w-64 overflow-y-auto border-r border-gray-400 bg-white">
              {sidebar}
            </aside>
          )}

          {/* Main Content - Scrollable */}
          <main className={`flex-1 overflow-y-auto px-6 py-8 ${hasSidebar ? 'ml-64' : ''}`}>
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
