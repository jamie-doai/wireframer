import type { ReactNode } from 'react'

type SectionGridProps = {
  columns?: number
  children: ReactNode
}

export function SectionGrid({ columns = 3, children }: SectionGridProps) {
  return <div className={`grid gap-6 grid-cols-${columns}`}>{children}</div>
}

export const meta = {
  category: 'section',
  label: 'Responsive column grid wrapper',
}

export default SectionGrid
