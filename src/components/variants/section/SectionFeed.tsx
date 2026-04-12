export const meta = {
  category: 'section',
  label: 'Activity feed with timestamps',
}

type FeedItem = {
  id: string
  avatar: string
  actor: string
  action: string
  target?: string
  timestamp: string
}

type SectionFeedProps = {
  title?: string
  items: FeedItem[]
}

export function SectionFeed({ title, items }: SectionFeedProps) {
  return (
    <div>
      {title && <h2 className="mb-4 text-lg font-medium text-gray-800">{title}</h2>}
      <ul className="space-y-0">
        {items.map((item, idx) => (
          <li
            key={item.id}
            className={`flex gap-3 px-0 py-3 ${
              idx < items.length - 1 ? 'border-b border-gray-400' : ''
            }`}
          >
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center border border-gray-400 bg-gray-200 text-xs font-medium text-gray-800">
              {item.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-800">
                <span className="font-medium">{item.actor}</span>{' '}
                {item.action}
                {item.target && (
                  <span className="font-medium"> {item.target}</span>
                )}
              </p>
              <p className="mt-0.5 text-xs text-gray-800">{item.timestamp}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SectionFeed
