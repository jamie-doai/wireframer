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
  const secondaryNav = nav.secondary?.admin || []
  const hasSidebar = sidebar !== null

  return (
    <div className="flex min-h-screen bg-white">
      {/* Main Navigation Sidebar - Fixed */}
      <nav className="fixed left-0 top-0 z-20 h-screen w-45 flex flex-col bg-gray-100 border-r border-gray-400">
        {/* Header */}
        <div className="p-6 border-b border-gray-400">
          <h1 className="text-xl font-bold text-gray-800">{nav.logo}</h1>
        </div>

        {/* Primary Navigation */}
        <div className="flex-1 p-4">
          <ul className="space-y-1">
            {nav.primary.map((link) => {
              const isActive = link.href !== '#'
              return (
                <li key={link.href}>
                  {link.href === '#' ? (
                    <button
                      className="w-full px-4 py-3 text-left text-sm text-gray-600 cursor-not-allowed"
                      disabled
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      to={link.href}
                      className={`block px-4 py-3 text-sm ${
                        isActive
                          ? 'bg-gray-900 text-white font-medium'
                          : 'text-gray-800 hover:bg-gray-200'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        {/* Secondary Navigation (Footer) */}
        {secondaryNav.length > 0 && (
          <div className="border-t border-gray-400">
            <ul className="p-4 space-y-1">
              {secondaryNav.map((link) => (
                <li key={link.label}>
                  <button
                    className="w-full px-4 py-3 text-left text-sm text-gray-800 hover:bg-gray-200 cursor-not-allowed"
                    disabled
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Main Area - positioned to the right of nav */}
      <div className="ml-45 flex flex-1 flex-col">
        {/* Fixed Header */}
        <header className="fixed left-45 right-0 top-0 z-10 border-b border-gray-400 bg-white">
          {header}
        </header>

        {/* Content Area - below header */}
        <div className="mt-32 flex flex-1">
          {/* mt-32 for header height */}
          {/* Sidebar - Fixed below header (conditional) */}
          {hasSidebar && (
            <aside className="fixed bottom-0 left-45 top-32 w-64 overflow-y-auto border-r border-gray-400 bg-white">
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
