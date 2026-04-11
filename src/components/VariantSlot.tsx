import { useState, useRef, useEffect } from 'react'
import { componentRegistry, registry } from '../config/registry'
import { useVariantContext } from '../context/VariantContext'

type VariantSlotProps = {
  category: string
  props: Record<string, unknown>
}

export function VariantSlot({ category, props }: VariantSlotProps) {
  const { activeVariants, setVariant, editMode } = useVariantContext()
  const [hovering, setHovering] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const activeName = activeVariants[category]
  const Component = componentRegistry[category]?.[activeName]
  const variants = registry[category] || {}

  // Close menu when clicking outside
  useEffect(() => {
    if (!menuOpen) return

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  if (!Component) {
    return <div>Variant not found: {category}/{activeName}</div>
  }

  return (
    <div
      className={`relative ${
        editMode
          ? `border-2 ${hovering ? 'border-gray-800 bg-gray-200' : 'border-gray-400 bg-gray-100'} cursor-pointer`
          : ''
      }`}
      onMouseEnter={() => editMode && setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onClick={() => editMode && setMenuOpen(!menuOpen)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <Component {...props} />
        </div>
        {editMode && (
          <div className="shrink-0 pl-1 pt-1 text-xs font-medium text-gray-600">
            ✎
          </div>
        )}
      </div>

      {editMode && menuOpen && (
        <div
          ref={menuRef}
          className="absolute top-full left-0 z-50 mt-1 flex flex-col gap-1 border border-gray-400 bg-white p-2 min-w-32"
        >
          {Object.entries(variants).map(([name]) => (
            <button
              key={name}
              onClick={(e) => {
                e.stopPropagation()
                setVariant(category, name)
                setMenuOpen(false)
              }}
              className={`px-2 py-1 text-xs font-medium text-left transition-colors ${
                name === activeName
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-800 border border-gray-300 hover:bg-gray-200'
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
