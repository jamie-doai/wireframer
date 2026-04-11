import type { ListItem } from '../../ui/types'

type SectionListProps = {
  items: ListItem[]
}

export function SectionList({ items }: SectionListProps) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.id} className="border-b border-gray-400 pb-3">
          <p className="font-medium text-gray-800">{item.label}</p>
          {item.description && <p className="text-sm text-gray-800">{item.description}</p>}
          {item.meta && <p className="mt-1 text-xs text-gray-800">{item.meta}</p>}
        </div>
      ))}
    </div>
  )
}

export const meta = {
  category: 'section',
  label: 'Vertical list of items',
}

export default SectionList
