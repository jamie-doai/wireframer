import type { ReactNode } from 'react'

type OutOfScopeProps = {
  children: ReactNode
  label?: string
}

export function OutOfScope({ children, label = 'Out of scope' }: OutOfScopeProps) {
  return (
    <div className="relative border border-dashed border-gray-400 bg-gray-100">
      <span className="absolute right-2 top-2 bg-gray-200 px-2 py-0.5 text-xs text-gray-800">
        {label}
      </span>
      <div className="p-4">
        {children}
      </div>
    </div>
  )
}
