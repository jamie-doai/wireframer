import { Link, useLocation } from 'react-router-dom'

export const meta = {
  category: 'nav',
  label: 'Bottom tab bar (mobile)',
}

type TabItem = {
  label: string
  href: string
  icon: string
}

type NavEProps = {
  tabs: TabItem[]
}

export function NavE({ tabs }: NavEProps) {
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-10 flex border-t border-gray-400 bg-white">
      {tabs.map((tab) => {
        const active = location.pathname === tab.href
        return (
          <Link
            key={tab.href}
            to={tab.href}
            className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-xs ${
              active ? 'bg-gray-900 text-white' : 'text-gray-800 hover:bg-gray-100'
            }`}
          >
            <span className="text-base leading-none">{tab.icon}</span>
            <span>{tab.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

export default NavE
