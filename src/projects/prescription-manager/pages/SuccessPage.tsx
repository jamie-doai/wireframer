import { Link } from 'react-router-dom'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/prescription-manager.json'

export default function SuccessPage() {
  const navProps = {
    logo: data.navigation.logo,
    username: data.navigation.username,
    links: data.navigation.primary,
  }

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="flex items-center justify-center py-20 px-6">
        <div className="max-w-md space-y-6 text-center">
          {/* Success Icon */}
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <span className="text-3xl">✓</span>
          </div>

          {/* Success Message */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">Request Submitted</h1>
            <p className="text-gray-700">
              Your prescription change request has been sent to your provider.
            </p>
          </div>

          {/* Next Steps */}
          <div className="rounded border border-gray-400 bg-gray-100 p-4 text-left">
            <h3 className="font-semibold text-gray-900">What happens next?</h3>
            <ol className="mt-3 space-y-2 text-sm text-gray-700">
              <li>
                <span className="font-medium text-gray-900">1.</span> Your provider will review your request
              </li>
              <li>
                <span className="font-medium text-gray-900">2.</span> You'll receive a response within 24 hours
              </li>
              <li>
                <span className="font-medium text-gray-900">3.</span> Check the History tab for updates
              </li>
            </ol>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link
              to="/pm/prescriptions"
              className="block rounded bg-gray-900 px-6 py-3 text-white hover:bg-gray-800"
            >
              Back to Prescriptions
            </Link>
            <Link
              to="/pm/dashboard"
              className="block rounded border border-gray-400 bg-white px-6 py-3 text-gray-900 hover:bg-gray-100"
            >
              Go to Dashboard
            </Link>
          </div>

          {/* Note */}
          <p className="text-xs text-gray-600">
            A confirmation email has been sent to your email address.
          </p>
        </div>
      </div>
    </LayoutFull>
  )
}
