import { Link } from 'react-router-dom'

export const meta = {
  category: 'nav',
  label: 'Top nav, logo left, links centered, user avatar right',
}

type NavBProps = {
  logo: string
  links: { label: string; href: string }[]
  username: string
}

export function NavB({ logo, links, username }: NavBProps) {
  return (
    <nav className="flex items-center justify-between border-b border-gray-400 bg-white px-6 py-3">
      <span className="font-medium text-gray-800">{logo}</span>
      <ul className="flex gap-6">
        {links.map((link) => (
          <li key={link.href}>
            <Link to={link.href} className="text-gray-800 underline-offset-2 hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300 text-xs font-medium text-gray-800">
        {username.slice(0, 2).toUpperCase()}
      </div>
    </nav>
  )
}

export default NavB
