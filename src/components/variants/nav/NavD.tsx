import { useState } from 'react'
import { Link } from 'react-router-dom'

export const meta = {
  category: 'nav',
  label: 'Top bar with hamburger drawer (mobile)',
}

type NavDProps = {
  logo: string
  links: { label: string; href: string }[]
  username?: string
}

export function NavD({ logo, links, username }: NavDProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="flex items-center justify-between border-b border-gray-400 bg-white px-4 py-3">
        <span className="font-medium text-gray-800">{logo}</span>
        <button
          onClick={() => setOpen(true)}
          className="flex flex-col gap-1 p-1"
          aria-label="Open menu"
        >
          <span className="block h-0.5 w-5 bg-gray-800" />
          <span className="block h-0.5 w-5 bg-gray-800" />
          <span className="block h-0.5 w-5 bg-gray-800" />
        </button>
      </nav>

      {open && (
        <>
          <div
            className="fixed inset-0 bg-gray-800 bg-opacity-50 z-20"
            onClick={() => setOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 z-30 w-64 border-r border-gray-400 bg-white">
            <div className="flex items-center justify-between border-b border-gray-400 px-4 py-3">
              <span className="font-medium text-gray-800">{logo}</span>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-800"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
            {username && (
              <div className="border-b border-gray-400 px-4 py-3 text-sm text-gray-800">
                {username}
              </div>
            )}
            <ul className="py-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 text-gray-800 hover:bg-gray-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </>
  )
}

export default NavD
