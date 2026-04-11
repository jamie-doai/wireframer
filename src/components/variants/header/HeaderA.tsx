import { Button } from '../../ui/Button'

export const meta = {
  category: 'header',
  label: 'Logo, nav links, and CTA button',
}

type HeaderAProps = {
  logo: string
  links: Array<{ label: string; href: string }>
  cta: { label: string; href: string }
}

export function HeaderA({ logo, links, cta }: HeaderAProps) {
  return (
    <div className="border-b border-gray-400 bg-white px-6 py-4">
      <div className="mx-auto max-w-4xl flex items-center justify-between">
        <span className="text-sm font-medium text-gray-800">{logo}</span>
        <div className="flex items-center gap-6">
          <nav className="flex gap-6">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-xs text-gray-800 hover:underline">
                {link.label}
              </a>
            ))}
          </nav>
          <Button href={cta.href} variant="primary" size="sm">
            {cta.label}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default HeaderA
