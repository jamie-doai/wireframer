export type NavLink = {
  label: string
  href: string
}

export type SelectOption = {
  label: string
  value: string
}

export type TableColumn<T> = {
  key: keyof T
  label: string
  align?: 'left' | 'right'
}

export type ListItem = {
  id: string
  label: string
  description?: string
  meta?: string
}

export type FieldDef = {
  name: string
  label: string
  type: 'text' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'toggle' | 'number' | 'file'
  options?: SelectOption[]
  helper?: string
  error?: string
  required?: boolean
}

export type TabItem = {
  label: string
  value: string
}

export type BreadcrumbItem = {
  label: string
  href?: string
}

export type DropdownItem = {
  label: string
  onClick: () => void
  disabled?: boolean
}

export type Size = 'sm' | 'md' | 'lg'

export type Variant = 'primary' | 'secondary' | 'ghost'
