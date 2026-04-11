type ToggleProps = {
  name: string
  label: string
  checked?: boolean
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function Toggle({ name, label, checked, onChange }: ToggleProps) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => {
          const input = document.getElementById(name) as HTMLInputElement
          if (input) {
            input.checked = !input.checked
            input.dispatchEvent(new Event('change', { bubbles: true }))
          }
        }}
        className={`h-6 w-10 border ${checked ? 'bg-gray-900' : 'bg-gray-300'} border-gray-400`}
      />
      <label htmlFor={name} className="text-sm text-gray-800">
        {label}
      </label>
      <input id={name} name={name} type="checkbox" checked={checked} onChange={onChange} hidden />
    </div>
  )
}
