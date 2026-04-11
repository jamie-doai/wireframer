import { Label } from './Label'
import type { SelectOption } from './types'

type SelectProps = {
  name: string
  label: string
  options: SelectOption[]
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void
  error?: string
  required?: boolean
}

export function Select({ name, label, options, value, onChange, error, required }: SelectProps) {
  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800"
      >
        <option value="">Select...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-gray-800">{error}</p>}
    </div>
  )
}
