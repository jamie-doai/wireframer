// Auto-assembled via import.meta.glob. No manual registration needed.
// Every file in src/components/variants/**/*.tsx must export a `meta` object.
// Per-project variants go in src/components/projects/{slug}/{category}/ — same rules apply.

import type { ComponentType } from 'react'

const globalModules = import.meta.glob('../components/variants/**/*.tsx', { eager: true })
const projectModules = import.meta.glob('../components/projects/**/*.tsx', { eager: true })
const modules = { ...globalModules, ...projectModules }

type VariantMeta = {
  category: string
  label: string
}

type VariantModule = {
  meta: VariantMeta
  default: ComponentType<Record<string, unknown>>
}

type Registry = {
  [category: string]: {
    [name: string]: {
      label: string
    }
  }
}

type ComponentRegistry = {
  [category: string]: {
    [name: string]: ComponentType<Record<string, unknown>>
  }
}

export const registry = Object.entries(modules).reduce<Registry>((acc, [path, module]) => {
  const mod = module as VariantModule
  if (!mod.meta?.category || !mod.meta?.label) return acc

  const fileName = path.split('/').at(-1)!
  const name = fileName.replace(/\.tsx$/, '')
  const category = mod.meta.category

  if (!acc[category]) acc[category] = {}
  acc[category][name] = { label: mod.meta.label }

  return acc
}, {})

export const componentRegistry = Object.entries(modules).reduce<ComponentRegistry>((acc, [path, module]) => {
  const mod = module as VariantModule
  if (!mod.meta?.category || !mod.meta?.label || !mod.default) return acc

  const fileName = path.split('/').at(-1)!
  const name = fileName.replace(/\.tsx$/, '')
  const category = mod.meta.category

  if (!acc[category]) acc[category] = {}
  acc[category][name] = mod.default

  return acc
}, {})

export type RegistryCategory = keyof typeof registry
