import { Link } from 'react-router-dom'
import { IconPlaceholder } from '../../ui/IconPlaceholder'

export const meta = {
  category: 'hero',
  label: 'Split, text + CTA left, image placeholder right',
}

type HeroCProps = {
  headline: string
  subtext?: string
  cta: { label: string; href: string }
}

export function HeroC({ headline, subtext, cta }: HeroCProps) {
  return (
    <section className="border-b border-gray-400 py-16">
      <div className="grid grid-cols-2 gap-8">
        <div>
          <h1 className="text-4xl font-medium text-gray-800">{headline}</h1>
          {subtext && <p className="mt-4 text-gray-800">{subtext}</p>}
          <Link to={cta.href} className="mt-8 inline-block bg-gray-900 px-6 py-3 text-white">
            {cta.label}
          </Link>
        </div>
        <div className="flex items-center justify-center">
          <IconPlaceholder width={300} height={300} label="Image" />
        </div>
      </div>
    </section>
  )
}

export default HeroC
