import type { TabItem } from './types'

type TabsProps = {
  items: TabItem[]
  active: string
  onChange: (value: string) => void
}

export function Tabs({ items, active, onChange }: TabsProps) {
  return (
    <div className="border-b border-gray-400">
      <div className="flex gap-4">
        {items.map((item) => (
          <button
            key={item.value}
            onClick={() => onChange(item.value)}
            className={`border-b-2 px-4 py-2 text-sm font-medium transition ${
              active === item.value ? 'border-gray-800 text-gray-800' : 'border-transparent text-gray-800'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}
