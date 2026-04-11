import { Input } from '../../ui/Input'
import { Textarea } from '../../ui/Textarea'
import { Select } from '../../ui/Select'
import { Checkbox } from '../../ui/Checkbox'
import { Button } from '../../ui/Button'
import type { FieldDef } from '../../ui/types'

type FormAProps = {
  fields: FieldDef[]
  onSubmit?: (data: Record<string, FormDataEntryValue>) => void
  submitLabel?: string
}

export function FormA({ fields, onSubmit, submitLabel = 'Submit' }: FormAProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData)
    onSubmit?.(data as Record<string, FormDataEntryValue>)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {fields.map((field) => (
        <div key={field.name}>
          {field.type === 'textarea' && (
            <Textarea name={field.name} label={field.label} error={field.error} required={field.required} />
          )}
          {field.type === 'select' && (
            <Select
              name={field.name}
              label={field.label}
              options={field.options || []}
              error={field.error}
              required={field.required}
            />
          )}
          {field.type === 'checkbox' && (
            <Checkbox name={field.name} label={field.label} helper={field.helper} />
          )}
          {['text', 'email', 'password', 'search'].includes(field.type) && (
            <Input
              name={field.name}
              label={field.label}
              type={field.type as 'text' | 'email' | 'password' | 'search'}
              helper={field.helper}
              error={field.error}
              required={field.required}
            />
          )}
        </div>
      ))}
      <Button type="submit">{submitLabel}</Button>
    </form>
  )
}

export const meta = {
  category: 'form',
  label: 'Stacked single-column form',
}

export default FormA
