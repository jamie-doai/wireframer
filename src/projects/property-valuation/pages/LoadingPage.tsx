import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Spinner } from '../../../components/ui/Spinner'
import { PropertyValuationLayout } from '../components/PropertyValuationLayout'
import data from '../data/property-valuation.json'

const steps = [
  { id: 1, label: 'Extracting text from PDFs...', duration: 1500 },
  { id: 2, label: 'Analyzing property data...', duration: 2000 },
  { id: 3, label: 'Building report structure...', duration: 1500 },
  { id: 4, label: 'Extracting evidence...', duration: 2000 },
]

export default function LoadingPage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  useEffect(() => {
    if (currentStep >= steps.length) {
      // All steps complete, navigate to report overview
      const timer = setTimeout(() => {
        navigate('/val/report')
      }, 500)
      return () => clearTimeout(timer)
    }

    // Start the current step
    const timer = setTimeout(() => {
      setCompletedSteps((prev) => [...prev, steps[currentStep].id])
      setCurrentStep((prev) => prev + 1)
    }, steps[currentStep].duration)

    return () => clearTimeout(timer)
  }, [currentStep, navigate])

  const getCurrentFile = () => {
    if (currentStep === 0) return 'Certificate of Title HA45D-670334.pdf'
    if (currentStep === 1) return 'Lease Agreement - TechHub NZ Ltd.pdf'
    if (currentStep === 2) return 'Building description analysis...'
    if (currentStep === 3) return 'Seismic Assessment Report - March 2024.pdf'
    return ''
  }

  return (
    <PropertyValuationLayout>
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6">
        <div className="w-full max-w-md text-center">
          <h1 className="text-2xl font-bold text-gray-900">Analyzing Documents...</h1>
          <p className="mt-2 text-gray-700">
            AI is processing {data.documents.filter((d) => d.documentType !== 'photo').length} documents
          </p>

          <div className="mt-8 space-y-4">
            {steps.map((step, index) => {
              const isCompleted = completedSteps.includes(step.id)
              const isActive = index === currentStep

              return (
                <div
                  key={step.id}
                  className={`flex items-center gap-3 rounded border p-3 ${
                    isActive
                      ? 'border-gray-900 bg-gray-100'
                      : isCompleted
                        ? 'border-gray-400 bg-gray-50'
                        : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex h-6 w-6 items-center justify-center">
                    {isCompleted ? (
                      <svg className="h-5 w-5 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : isActive ? (
                      <Spinner size="sm" />
                    ) : (
                      <div className="h-5 w-5 rounded-full border border-gray-300" />
                    )}
                  </div>
                  <span
                    className={`flex-1 text-left text-sm ${
                      isActive ? 'font-medium text-gray-900' : isCompleted ? 'text-gray-700' : 'text-gray-500'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              )
            })}
          </div>

          {currentStep < steps.length && (
            <div className="mt-6 text-sm text-gray-700">
              <p>Processing: {getCurrentFile()}</p>
            </div>
          )}

          {currentStep >= steps.length && (
            <div className="mt-6">
              <p className="text-sm font-medium text-gray-900">Analysis complete!</p>
              <p className="text-xs text-gray-700">Redirecting to report...</p>
            </div>
          )}
        </div>
      </div>
    </PropertyValuationLayout>
  )
}
