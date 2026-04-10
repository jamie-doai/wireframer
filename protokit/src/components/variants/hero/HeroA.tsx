import { Link } from 'react-router-dom'

export const meta = {
  category: 'hero',
  label: 'Left-aligned headline + CTA',
}

type HeroAProps = {
  headline: string
  subtext?: string
  cta: { label: string; href: string }
}

export function HeroA({ headline, subtext, cta }: HeroAProps) {
  return (
    <section className="border-b border-gray-400 py-16">
      <h1 className="text-4xl font-medium text-gray-800">{headline}</h1>
      {subtext && <p className="mt-4 max-w-xl text-gray-800">{subtext}</p>}
      <Link
        to={cta.href}
        className="mt-8 inline-block bg-gray-900 px-6 py-3 text-white"
      >
        {cta.label}
      </Link>
    </section>
  )
}

export default HeroA
