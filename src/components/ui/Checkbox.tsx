type CheckboxProps = {
  name: string
  label: string
  checked?: boolean
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  helper?: string
}

export function Checkbox({ name, label, checked, onChange, helper }: CheckboxProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <input
          id={name}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="h-4 w-4 border border-gray-400 bg-white"
        />
        <label htmlFor={name} className="text-sm text-gray-800">
          {label}
        </label>
      </div>
      {helper && <p className="text-xs text-gray-800">{helper}</p>}
    </div>
  )
}
