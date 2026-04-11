import { IconPlaceholder } from '../../ui/IconPlaceholder'

export const meta = {
  category: 'section',
  label: 'Feature grid with icons and descriptions',
}

type Feature = {
  title: string
  description: string
}

type SectionFeaturesProps = {
  title: string
  features: Feature[]
}

export function SectionFeatures({ title, features }: SectionFeaturesProps) {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-2xl font-medium text-gray-800">{title}</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {features.map((feature, idx) => (
            <div key={idx} className="text-center">
              <div className="mb-4 flex justify-center">
                <IconPlaceholder width={60} height={60} />
              </div>
              <h3 className="mb-2 font-medium text-gray-800">{feature.title}</h3>
              <p className="text-sm text-gray-800">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SectionFeatures
