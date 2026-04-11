import type { SelectOption } from './types'

type RadioProps = {
  name: string
  label: string
  options: SelectOption[]
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function Radio({ name, label, options, value, onChange }: RadioProps) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-medium text-gray-800">{label}</legend>
      {options.map((opt) => (
        <div key={opt.value} className="flex items-center gap-2">
          <input
            id={`${name}-${opt.value}`}
            name={name}
            type="radio"
            value={opt.value}
            checked={value === opt.value}
            onChange={onChange}
            className="h-4 w-4 border border-gray-400"
          />
          <label htmlFor={`${name}-${opt.value}`} className="text-sm text-gray-800">
            {opt.label}
          </label>
        </div>
      ))}
    </fieldset>
  )
}
