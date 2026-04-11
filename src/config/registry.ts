// Auto-assembled via import.meta.glob. No manual registration needed.
// Every file in src/components/variants/**/*.tsx must export a `meta` object.

const modules = import.meta.glob('../components/variants/**/*.tsx', { eager: true })

type VariantMeta = {
  category: string
  label: string
}

type VariantModule = {
  meta: VariantMeta
}

type Registry = {
  [category: string]: {
    [name: string]: {
      label: string
    }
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

export type RegistryCategory = keyof typeof registry
