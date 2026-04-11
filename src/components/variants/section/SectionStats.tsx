import { CardC } from '../card/CardC'

export const meta = {
  category: 'section',
  label: 'Stats grid with title',
}

type Stat = {
  title: string
  value: number
  unit?: string
}

type SectionStatsProps = {
  title: string
  description?: string
  stats: Stat[]
}

export function SectionStats({ title, description, stats }: SectionStatsProps) {
  return (
    <section className="border-y border-gray-400 bg-gray-100 px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-medium text-gray-800">{title}</h2>
          {description && <p className="mt-2 text-sm text-gray-800">{description}</p>}
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {stats.map((stat, idx) => (
            <CardC
              key={idx}
              label={stat.title}
              value={String(stat.value)}
              delta={stat.unit}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default SectionStats
