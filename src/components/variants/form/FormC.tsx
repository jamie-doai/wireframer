import { Input } from '../../ui/Input'
import { Select } from '../../ui/Select'
import { Button } from '../../ui/Button'
import type { FieldDef } from '../../ui/types'

type FormCProps = {
  fields: FieldDef[]
  onSubmit?: (data: Record<string, FormDataEntryValue>) => void
  submitLabel?: string
}

export function FormC({ fields, onSubmit, submitLabel = 'Search' }: FormCProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData)
    onSubmit?.(data as Record<string, FormDataEntryValue>)
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-3">
      {fields.map((field) => (
        <div key={field.name}>
          {field.type === 'select' && (
            <Select name={field.name} label={field.label} options={field.options || []} required={field.required} />
          )}
          {['text', 'email', 'password', 'search'].includes(field.type) && (
            <Input
              name={field.name}
              label={field.label}
              type={field.type as 'text' | 'email' | 'password' | 'search'}
              placeholder={field.label}
              required={field.required}
            />
          )}
        </div>
      ))}
      <Button type="submit" size="md">
        {submitLabel}
      </Button>
    </form>
  )
}

export const meta = {
  category: 'form',
  label: 'Inline/compact row form',
}

export default FormC
