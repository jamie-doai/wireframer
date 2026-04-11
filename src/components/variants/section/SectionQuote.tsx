export const meta = {
  category: 'section',
  label: 'Highlighted quote section',
}

type SectionQuoteProps = {
  quote: string
  attribution?: string
}

export function SectionQuote({ quote, attribution }: SectionQuoteProps) {
  return (
    <section className="border-y border-gray-400 bg-gray-100 px-6 py-12">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-lg font-medium text-gray-800">{quote}</p>
        {attribution && (
          <p className="mt-4 text-sm text-gray-600">{attribution}</p>
        )}
      </div>
    </section>
  )
}

export default SectionQuote
