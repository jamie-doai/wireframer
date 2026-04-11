import { Button } from '../../ui/Button'

export const meta = {
  category: 'section',
  label: 'Call-to-action banner section',
}

type SectionCtaProps = {
  title: string
  subtitle?: string
  buttonText: string
  backgroundColor?: 'white' | 'gray'
}

export function SectionCta({ title, subtitle, buttonText, backgroundColor = 'gray' }: SectionCtaProps) {
  const bgClass = backgroundColor === 'gray' ? 'bg-gray-100' : 'bg-white'
  const borderClass = backgroundColor === 'gray' ? 'border-y border-gray-400' : ''

  return (
    <section className={`${bgClass} ${borderClass} px-6 py-12`}>
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-medium text-gray-800">{title}</h2>
        {subtitle && <p className="mt-2 text-sm text-gray-800">{subtitle}</p>}
        <div className="mt-6">
          <Button>{buttonText}</Button>
        </div>
      </div>
    </section>
  )
}

export default SectionCta
