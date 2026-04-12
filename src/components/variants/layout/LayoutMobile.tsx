import type { ReactNode } from 'react'

export const meta = {
  category: 'layout',
  label: 'Mobile single column, sticky nav',
}

type LayoutMobileProps = {
  nav: ReactNode
  bottomNav?: ReactNode
  children: ReactNode
}

export function LayoutMobile({ nav, bottomNav, children }: LayoutMobileProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 z-10">{nav}</div>
      <main className={`px-4 py-6 ${bottomNav ? 'pb-20' : ''}`}>{children}</main>
      {bottomNav && bottomNav}
    </div>
  )
}

export default LayoutMobile
