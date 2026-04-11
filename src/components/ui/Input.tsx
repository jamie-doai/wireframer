import { Label } from './Label'

type InputProps = {
  name: string
  label: string
  type?: 'text' | 'email' | 'password' | 'search'
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  helper?: string
  error?: string
  required?: boolean
}

export function Input({
  name,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  helper,
  error,
  required,
}: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`border bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400 ${
          error ? 'border-gray-400' : 'border-gray-400'
        }`}
      />
      {helper && <p className="text-xs text-gray-800">{helper}</p>}
      {error && <p className="text-xs text-gray-800">{error}</p>}
    </div>
  )
}
