type ToggleProps = {
  name: string
  label: string
  checked?: boolean
  onChange?: (checked: boolean) => void
}

export function Toggle({ name, label, checked, onChange }: ToggleProps) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange?.(!checked)}
        className={`h-6 w-10 border ${checked ? 'bg-gray-900' : 'bg-gray-300'} border-gray-400`}
      />
      <label htmlFor={name} className="text-sm text-gray-800">
        {label}
      </label>
      <input id={name} name={name} type="checkbox" checked={checked} hidden readOnly />
    </div>
  )
}
