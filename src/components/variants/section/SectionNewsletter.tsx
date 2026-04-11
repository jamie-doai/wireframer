import { Button } from '../../ui/Button'

export const meta = {
  category: 'section',
  label: 'Newsletter signup section',
}

type SectionNewsletterProps = {
  title: string
  subtitle?: string
  inputPlaceholder?: string
  buttonText?: string
}

export function SectionNewsletter({
  title,
  subtitle,
  inputPlaceholder = 'Enter your email',
  buttonText = 'Subscribe',
}: SectionNewsletterProps) {
  return (
    <section className="border-y border-gray-400 bg-gray-100 px-6 py-12">
      <div className="mx-auto max-w-md text-center">
        <h2 className="text-2xl font-medium text-gray-800">{title}</h2>
        {subtitle && <p className="mt-2 text-sm text-gray-800">{subtitle}</p>}
        <div className="mt-6 flex gap-2">
          <input
            type="email"
            placeholder={inputPlaceholder}
            className="flex-1 border border-gray-400 bg-white px-3 py-2 text-xs text-gray-800 placeholder-gray-600"
          />
          <Button>{buttonText}</Button>
        </div>
      </div>
    </section>
  )
}

export default SectionNewsletter
