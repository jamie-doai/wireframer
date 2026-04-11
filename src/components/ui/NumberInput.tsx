import { Label } from './Label'

type NumberInputProps = {
  name: string
  label: string
  value?: number
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  min?: number
  max?: number
}

export function NumberInput({ name, label, value, onChange, min, max }: NumberInputProps) {
  const handleIncrement = () => {
    const input = document.getElementById(name) as HTMLInputElement
    if (input) {
      const current = parseInt(input.value || '0', 10)
      const next = max !== undefined ? Math.min(current + 1, max) : current + 1
      input.value = String(next)
      input.dispatchEvent(new Event('change', { bubbles: true }))
    }
  }

  const handleDecrement = () => {
    const input = document.getElementById(name) as HTMLInputElement
    if (input) {
      const current = parseInt(input.value || '0', 10)
      const next = min !== undefined ? Math.max(current - 1, min) : current - 1
      input.value = String(next)
      input.dispatchEvent(new Event('change', { bubbles: true }))
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={name}>{label}</Label>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleDecrement}
          className="border border-gray-400 bg-white px-2 py-1 text-sm text-gray-800 hover:bg-gray-100"
        >
          −
        </button>
        <input
          id={name}
          name={name}
          type="number"
          value={value}
          onChange={onChange}
          min={min}
          max={max}
          className="w-16 border border-gray-400 bg-white px-2 py-1 text-center text-sm text-gray-800"
        />
        <button
          type="button"
          onClick={handleIncrement}
          className="border border-gray-400 bg-white px-2 py-1 text-sm text-gray-800 hover:bg-gray-100"
        >
          +
        </button>
      </div>
    </div>
  )
}
