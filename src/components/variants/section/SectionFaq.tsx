import { useState } from 'react'

export const meta = {
  category: 'section',
  label: 'FAQ with collapsible items',
}

type FaqItem = {
  question: string
  answer: string
}

type SectionFaqProps = {
  title: string
  items: FaqItem[]
}

export function SectionFaq({ title, items }: SectionFaqProps) {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null)

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-12 text-center text-2xl font-medium text-gray-800">{title}</h2>
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="border border-gray-400 bg-white">
              <button
                onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                className="flex w-full items-center justify-between px-6 py-4 text-left font-medium text-gray-800 hover:bg-gray-100"
              >
                <span>{item.question}</span>
                <span className="text-gray-600">{expandedIdx === idx ? '−' : '+'}</span>
              </button>
              {expandedIdx === idx && (
                <div className="border-t border-gray-400 px-6 py-4">
                  <p className="text-sm text-gray-800">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SectionFaq
