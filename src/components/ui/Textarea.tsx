import { Label } from './Label'

type TextareaProps = {
  name: string
  label: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  placeholder?: string
  rows?: number
  error?: string
  required?: boolean
}

export function Textarea({
  name,
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  error,
  required,
}: TextareaProps) {
  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="border border-gray-400 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400"
      />
      {error && <p className="text-xs text-gray-800">{error}</p>}
    </div>
  )
}
