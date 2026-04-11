import { useState } from 'react'
import { componentRegistry, registry } from '../config/registry'
import { useVariantContext } from '../context/VariantContext'

type VariantSlotProps = {
  category: string
  props: Record<string, unknown>
}

export function VariantSlot({ category, props }: VariantSlotProps) {
  const { activeVariants, setVariant } = useVariantContext()
  const [hovering, setHovering] = useState(false)

  const activeName = activeVariants[category]
  const Component = componentRegistry[category]?.[activeName]
  const variants = registry[category] || {}

  if (!Component) {
    return <div>Variant not found: {category}/{activeName}</div>
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <Component {...props} />

      {hovering && (
        <div className="absolute top-0 right-0 z-50 flex flex-col gap-1 bg-gray-900 p-2 rounded">
          {Object.entries(variants).map(([name]) => (
            <button
              key={name}
              onClick={() => setVariant(category, name)}
              className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
                name === activeName
                  ? 'bg-gray-900 text-white border border-white'
                  : 'bg-gray-200 text-gray-800 border border-gray-400 hover:bg-gray-300'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
