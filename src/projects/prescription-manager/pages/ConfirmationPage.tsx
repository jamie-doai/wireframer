import { useSearchParams, Link } from 'react-router-dom'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/prescription-manager.json'

export default function ConfirmationPage() {
  const [searchParams] = useSearchParams()
  const rxId = searchParams.get('rxId') || 'rx-001'
  const requestType = searchParams.get('requestType') || 'refill'
  const details = searchParams.get('details') || ''

  const prescription = data.prescriptions.find((rx) => rx.id === rxId)
  const requestTypeData = data.requestTypes.find((rt) => rt.id === requestType)

  const navProps = {
    logo: data.navigation.logo,
    username: data.navigation.username,
    links: data.navigation.primary,
  }

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="space-y-6 px-6 py-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Review Your Request</h1>
          <p className="mt-2 text-gray-700">Please verify the details before submitting</p>
        </div>

        {/* Request Summary */}
        <div className="space-y-4 rounded border border-gray-400 bg-gray-100 p-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-gray-700">MEDICATION</p>
              <p className="mt-2 font-medium text-gray-900">{prescription?.name}</p>
              {prescription && (
                <p className="text-sm text-gray-700">{prescription.dosage}</p>
              )}
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-700">REQUEST TYPE</p>
              <p className="mt-2 font-medium text-gray-900">{requestTypeData?.label}</p>
            </div>
            {details && (
              <div className="col-span-2">
                <p className="text-xs font-semibold text-gray-700">ADDITIONAL DETAILS</p>
                <p className="mt-2 text-gray-900">{details}</p>
              </div>
            )}
          </div>
        </div>

        {/* Provider Info */}
        <div className="rounded border border-gray-400 bg-white p-6">
          <p className="text-sm text-gray-700">This request will be sent to:</p>
          <p className="mt-2 text-lg font-semibold text-gray-900">{prescription?.provider}</p>
          <p className="text-sm text-gray-700">{prescription?.providerSpecialty}</p>
          <p className="mt-3 text-xs text-gray-600">
            You'll receive a response within 24 hours. Check your dashboard or email for updates.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 border-t border-gray-300 pt-6">
          <Link
            to={`/pm/request?rxId=${rxId}`}
            className="rounded border border-gray-400 bg-white px-6 py-3 text-gray-900 hover:bg-gray-100"
          >
            Go Back
          </Link>
          <Link
            to="/pm/success"
            className="rounded bg-gray-900 px-6 py-3 text-white hover:bg-gray-800"
          >
            Submit Request
          </Link>
        </div>
      </div>
    </LayoutFull>
  )
}
