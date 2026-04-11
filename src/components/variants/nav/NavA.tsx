import { Link } from 'react-router-dom'

export const meta = {
  category: 'nav',
  label: 'Top nav, logo left, links right',
}

type NavAProps = {
  logo: string
  links: { label: string; href: string }[]
}

export function NavA({ logo, links }: NavAProps) {
  return (
    <nav className="flex items-center justify-between border-b border-gray-400 bg-white px-6 py-3">
      <span className="font-medium text-gray-800">{logo}</span>
      <ul className="flex gap-6">
        {links.map((link) => (
          <li key={link.href}>
            <Link to={link.href} className="text-gray-800 hover:text-gray-800 underline-offset-2 hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default NavA
