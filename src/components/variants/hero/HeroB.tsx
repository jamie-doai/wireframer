import { Link } from 'react-router-dom'

export const meta = {
  category: 'hero',
  label: 'Centered, headline + subtext + two CTAs',
}

type HeroBProps = {
  headline: string
  subtext?: string
  ctas: { label: string; href: string }[]
}

export function HeroB({ headline, subtext, ctas }: HeroBProps) {
  return (
    <section className="border-b border-gray-400 py-16 text-center">
      <h1 className="text-4xl font-medium text-gray-800">{headline}</h1>
      {subtext && <p className="mx-auto mt-4 max-w-xl text-gray-800">{subtext}</p>}
      <div className="mt-8 flex justify-center gap-3">
        {ctas.map((cta) => (
          <Link key={cta.href} to={cta.href} className="inline-block bg-gray-900 px-6 py-3 text-white">
            {cta.label}
          </Link>
        ))}
      </div>
    </section>
  )
}

export default HeroB
