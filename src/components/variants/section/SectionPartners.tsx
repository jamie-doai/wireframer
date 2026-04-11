export const meta = {
  category: 'section',
  label: 'Logo partner/client grid',
}

type Partner = {
  name: string
  logo: string
}

type SectionPartnersProps = {
  title: string
  partners: Partner[]
}

export function SectionPartners({ title, partners }: SectionPartnersProps) {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-2xl font-medium text-gray-800">{title}</h2>
        <div className="grid gap-6 sm:grid-cols-4">
          {partners.map((partner, idx) => (
            <div key={idx} className="flex items-center justify-center border border-gray-400 bg-gray-100 p-6">
              <p className="text-center text-xs font-medium text-gray-600">{partner.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SectionPartners
