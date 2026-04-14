import { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/prescription-manager.json'

export default function RequestPage() {
  const [searchParams] = useSearchParams()
  const rxId = searchParams.get('rxId') || 'rx-001'
  const prescription = data.prescriptions.find((rx) => rx.id === rxId)

  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [details, setDetails] = useState('')

  const navProps = {
    logo: data.navigation.logo,
    username: data.navigation.username,
    links: data.navigation.primary,
  }

  const contextualNav = data.navigation.contextual?.['/pm/request'] || []

  const selectedRequestType = data.requestTypes.find((rt) => rt.id === selectedType)

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="space-y-6 px-6 py-8">
        <div>
          <Link to="/pm/prescriptions" className="text-sm font-medium text-gray-900 hover:underline">
            ← Back
          </Link>
          <h1 className="mt-4 text-3xl font-bold text-gray-900">Request Change</h1>
          {prescription && (
            <p className="mt-2 text-lg text-gray-700">For: <span className="font-semibold">{prescription.name}</span></p>
          )}
        </div>

        {/* Request Type Selection */}
        <div className="space-y-4">
          <h2 className="font-semibold text-gray-900">What would you like to do?</h2>
          <div className="space-y-2">
            {data.requestTypes.map((requestType) => (
              <button
                key={requestType.id}
                onClick={() => setSelectedType(requestType.id)}
                className={`w-full rounded border p-4 text-left transition ${
                  selectedType === requestType.id
                    ? 'border-gray-900 bg-gray-100'
                    : 'border-gray-400 bg-white hover:bg-gray-50'
                }`}
              >
                <p className="font-semibold text-gray-900">{requestType.label}</p>
                <p className="mt-1 text-sm text-gray-700">{requestType.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Additional Details Input */}
        {selectedRequestType && selectedRequestType.requiresDetails && (
          <div className="space-y-3">
            <label className="block">
              <span className="font-medium text-gray-900">{selectedRequestType.detailsLabel}</span>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Provide additional details..."
                className="mt-2 w-full rounded border border-gray-400 px-3 py-2 text-gray-900 placeholder-gray-500"
                rows={4}
              />
            </label>
          </div>
        )}

        {/* Additional Info Box */}
        {selectedType && (
          <div className="rounded border border-gray-400 bg-gray-100 p-4">
            <p className="text-sm text-gray-800">
              Your request will be sent to <span className="font-semibold">{prescription?.provider}</span> for review.
              They'll respond within 24 hours.
            </p>
          </div>
        )}

        {/* Contextual Navigation */}
        {contextualNav.length > 0 && selectedType && (
          <div className="flex gap-3 border-t border-gray-300 pt-6">
            {contextualNav.map((link) => (
              <Link
                key={link.href}
                to={`${link.href}?rxId=${rxId}&requestType=${selectedType}&details=${encodeURIComponent(details)}`}
                className="rounded bg-gray-900 px-6 py-3 text-white hover:bg-gray-800"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}

        {!selectedType && (
          <button
            disabled
            className="rounded bg-gray-300 px-6 py-3 text-white cursor-not-allowed"
          >
            Select an option to continue
          </button>
        )}
      </div>
    </LayoutFull>
  )
}
