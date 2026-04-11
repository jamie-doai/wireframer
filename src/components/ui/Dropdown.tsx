import { useState } from 'react'
import type { DropdownItem } from './types'

type DropdownProps = {
  trigger: React.ReactNode
  items: DropdownItem[]
}

export function Dropdown({ trigger, items }: DropdownProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative inline-block">
      <button onClick={() => setOpen(!open)} className="text-gray-800">
        {trigger}
      </button>
      {open && (
        <>
          <div className="fixed inset-0" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full border border-gray-400 bg-white shadow-lg">
            {items.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  item.onClick()
                  setOpen(false)
                }}
                disabled={item.disabled}
                className="block w-full px-4 py-2 text-left text-sm text-gray-800 hover:bg-gray-100 disabled:opacity-50"
              >
                {item.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
