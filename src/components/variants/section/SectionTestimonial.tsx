export const meta = {
  category: 'section',
  label: 'Customer testimonials grid',
}

type Testimonial = {
  quote: string
  author: string
  role: string
}

type SectionTestimonialProps = {
  title: string
  testimonials: Testimonial[]
}

export function SectionTestimonial({ title, testimonials }: SectionTestimonialProps) {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-2xl font-medium text-gray-800">{title}</h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="border border-gray-400 bg-white p-6">
              <p className="text-sm text-gray-800">{testimonial.quote}</p>
              <div className="mt-4 border-t border-gray-400 pt-4">
                <p className="font-medium text-gray-800">{testimonial.author}</p>
                <p className="text-xs text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SectionTestimonial
