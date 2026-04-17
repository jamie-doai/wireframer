import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import data from '../data/property-valuation.json'

type PropertyValuationLayoutProps = {
  sectionSidebar?: ReactNode
  children: ReactNode
}

export function PropertyValuationLayout({ sectionSidebar, children }: PropertyValuationLayoutProps) {
  const nav = data.navigation
  const secondaryNav = nav.secondary?.admin || []

  return (
    <div className="flex min-h-screen bg-white">
      {/* Main Navigation Sidebar - Fixed */}
      <nav className="fixed left-0 top-0 h-screen w-45 flex flex-col bg-gray-100 border-r border-gray-400">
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

      {/* Section Sidebar (if provided) - Fixed */}
      {sectionSidebar && (
        <div className="fixed left-45 top-0 h-screen w-64 overflow-y-auto border-r border-gray-400 bg-white">
          {sectionSidebar}
        </div>
      )}

      {/* Main Content - Scrollable with margin for fixed sidebars */}
      <main
        className={`min-h-screen flex-1 overflow-y-auto px-6 py-8 ${
          sectionSidebar ? 'ml-[calc(11.25rem+16rem)]' : 'ml-45'
        }`}
      >
        {children}
      </main>
    </div>
  )
}
