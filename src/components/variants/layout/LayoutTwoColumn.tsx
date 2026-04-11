import type { ReactNode } from 'react'

export const meta = {
  category: 'layout',
  label: 'Two-column: text left, image right',
}

type LayoutTwoColumnProps = {
  nav: ReactNode
  left: ReactNode
  right: ReactNode
}

export function LayoutTwoColumn({ nav, left, right }: LayoutTwoColumnProps) {
  return (
    <div className="flex min-h-screen flex-col">
      {nav}
      <div className="flex flex-1">
        <div className="flex-1 overflow-auto">
          <div className="px-6 py-8">{left}</div>
        </div>
        <div className="flex-1 border-l border-gray-400 overflow-auto">
          <div className="px-6 py-8">{right}</div>
        </div>
      </div>
    </div>
  )
}

export default LayoutTwoColumn
