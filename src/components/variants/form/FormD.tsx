import type { ReactNode } from 'react'

export const meta = {
  category: 'form',
  label: 'Multi-step stepper with progress',
}

type Step = {
  label: string
  content: ReactNode
}

type FormDProps = {
  steps: Step[]
  currentStep: number
  onStepChange: (step: number) => void
}

export function FormD({ steps, currentStep, onStepChange }: FormDProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-1 items-center gap-3">
            <button
              onClick={() => onStepChange(idx)}
              className={`flex h-8 w-8 items-center justify-center text-xs font-medium ${
                idx === currentStep
                  ? 'bg-gray-900 text-white'
                  : idx < currentStep
                    ? 'bg-gray-400 text-white'
                    : 'bg-gray-200 text-gray-800'
              }`}
            >
              {idx + 1}
            </button>
            <span className="text-xs text-gray-800">{step.label}</span>
            {idx < steps.length - 1 && (
              <div className="flex-1 border-t border-gray-400 mx-2" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-8 border border-gray-400 bg-white p-6">
        {steps[currentStep].content}
      </div>
      <div className="flex gap-4">
        <button
          onClick={() => onStepChange(currentStep - 1)}
          disabled={currentStep === 0}
          className="text-xs text-gray-800 hover:underline disabled:text-gray-400"
        >
          Previous
        </button>
        <button
          onClick={() => onStepChange(currentStep + 1)}
          disabled={currentStep === steps.length - 1}
          className="text-xs text-gray-800 hover:underline disabled:text-gray-400"
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default FormD
