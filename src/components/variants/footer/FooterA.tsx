export const meta = {
  category: 'footer',
  label: 'Logo, link columns, copyright',
}

type FooterLink = { label: string; href: string }

type FooterAProps = {
  logo: string
  columns: Array<{ title: string; links: FooterLink[] }>
  copyright: string
}

export function FooterA({ logo, columns, copyright }: FooterAProps) {
  return (
    <footer className="border-t border-gray-400 bg-white px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="pr-8">
            <p className="text-sm font-medium text-gray-800">{logo}</p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-xs font-medium text-gray-800">{col.title}</p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-xs text-gray-800 hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-400 pt-6 text-center">
          <p className="text-xs text-gray-800">{copyright}</p>
        </div>
      </div>
    </footer>
  )
}

export default FooterA
