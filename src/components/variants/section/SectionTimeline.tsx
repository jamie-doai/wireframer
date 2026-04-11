export const meta = {
  category: 'section',
  label: 'Vertical timeline with events',
}

type TimelineEvent = {
  label: string
  title: string
  description: string
}

type SectionTimelineProps = {
  title: string
  events: TimelineEvent[]
}

export function SectionTimeline({ title, events }: SectionTimelineProps) {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-2xl font-medium text-gray-800">{title}</h2>
        <div className="space-y-8">
          {events.map((event, idx) => (
            <div key={idx} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-900 text-xs font-medium text-white">
                  {idx + 1}
                </div>
                {idx < events.length - 1 && (
                  <div className="mt-2 h-12 border-l border-gray-400" />
                )}
              </div>
              <div className="pb-4">
                <p className="text-xs font-medium text-gray-600">{event.label}</p>
                <h3 className="mt-1 font-medium text-gray-800">{event.title}</h3>
                <p className="mt-2 text-sm text-gray-800">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SectionTimeline
