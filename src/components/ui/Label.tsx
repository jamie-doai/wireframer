type LabelProps = {
  htmlFor: string
  children: React.ReactNode
  required?: boolean
}

export function Label({ htmlFor, children, required }: LabelProps) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium text-gray-800">
      {children}
      {required && <span className="ml-1 text-gray-800">*</span>}
    </label>
  )
}
