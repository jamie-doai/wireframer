import { useState } from 'react'

type FileUploadProps = {
  name: string
  label: string
  onFileSelect?: (file: File) => void
}

export function FileUpload({ name, label, onFileSelect }: FileUploadProps) {
  const [fileName, setFileName] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFileName(file.name)
      onFileSelect?.(file)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-800">{label}</label>
      <label
        htmlFor={name}
        className="flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-gray-400 bg-white p-6 text-center hover:bg-gray-100"
      >
        <p className="text-sm text-gray-800">{fileName || 'Click to upload'}</p>
        <input id={name} name={name} type="file" onChange={handleChange} className="hidden" />
      </label>
    </div>
  )
}
