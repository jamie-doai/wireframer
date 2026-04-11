import { Link } from 'react-router-dom'
import type { NavLink } from '../../ui/types'

export const meta = {
  category: 'nav',
  label: 'Vertical sidebar nav, logo top, stacked links, user bottom',
}

type NavCProps = {
  logo: string
  links: NavLink[]
  username: string
}

export function NavC({ logo, links, username }: NavCProps) {
  return (
    <nav className="flex h-screen w-48 flex-col border-r border-gray-400 bg-white p-6">
      <div className="border-b border-gray-400 pb-6">
        <span className="font-medium text-gray-800">{logo}</span>
      </div>
      <ul className="flex flex-1 flex-col gap-3 py-6">
        {links.map((link) => (
          <li key={link.href}>
            <Link to={link.href} className="text-sm text-gray-800 underline-offset-2 hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="border-t border-gray-400 pt-3 text-xs font-medium text-gray-800">{username}</div>
    </nav>
  )
}

export default NavC
