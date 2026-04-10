// Manually maintained in Tier 0. Replaced with import.meta.glob auto-assembly in T1.1.
// Shape: { [category]: { [name]: { label: string } } }

export const registry = {
  nav: {
    NavA: { label: 'Top nav, logo left, links right' },
  },
  layout: {
    LayoutFull: { label: 'Single column, nav slot + main slot' },
  },
  hero: {
    HeroA: { label: 'Left-aligned headline + CTA' },
  },
} as const

export type Registry = typeof registry
export type RegistryCategory = keyof Registry
