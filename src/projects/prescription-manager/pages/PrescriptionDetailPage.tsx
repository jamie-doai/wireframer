import { useSearchParams, Link } from 'react-router-dom'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/prescription-manager.json'

export default function PrescriptionDetailPage() {
  const [searchParams] = useSearchParams()
  const rxId = searchParams.get('id') || 'rx-001'
  const prescription = data.prescriptions.find((rx) => rx.id === rxId)

  const navProps = {
    logo: data.navigation.logo,
    username: data.navigation.username,
    links: data.navigation.primary,
  }

  const contextualNav = data.navigation.contextual?.['/pm/prescription-detail'] || []

  if (!prescription) {
    return (
      <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
        <div className="flex items-center justify-center py-20">
          <p className="text-gray-700">Prescription not found</p>
        </div>
      </LayoutFull>
    )
  }

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="space-y-6 px-6 py-8">
        {/* Back Link */}
        <Link to="/pm/prescriptions" className="text-sm font-medium text-gray-900 hover:underline">
          ← Back to Prescriptions
        </Link>

        {/* Medication Header */}
        <div className="space-y-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{prescription.name}</h1>
            <p className="mt-1 text-lg text-gray-700">{prescription.dosage}</p>
          </div>

          {/* Key Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded border border-gray-400 bg-gray-100 p-4">
              <p className="text-xs font-semibold text-gray-700">FREQUENCY</p>
              <p className="mt-2 font-medium text-gray-900">{prescription.frequency}</p>
            </div>
            <div className="rounded border border-gray-400 bg-gray-100 p-4">
              <p className="text-xs font-semibold text-gray-700">QUANTITY</p>
              <p className="mt-2 font-medium text-gray-900">{prescription.quantity} tablets</p>
            </div>
            <div className="rounded border border-gray-400 bg-gray-100 p-4">
              <p className="text-xs font-semibold text-gray-700">REFILLS REMAINING</p>
              <p className="mt-2 font-medium text-gray-900">{prescription.refillsRemaining}</p>
            </div>
            <div className="rounded border border-gray-400 bg-gray-100 p-4">
              <p className="text-xs font-semibold text-gray-700">LAST FILLED</p>
              <p className="mt-2 font-medium text-gray-900">{prescription.lastFilled}</p>
            </div>
          </div>
        </div>

        {/* Provider Info */}
        <div className="rounded border border-gray-400 bg-white p-6">
          <h3 className="font-semibold text-gray-900">Prescribing Provider</h3>
          <div className="mt-4 space-y-2">
            <p className="text-gray-900">
              <span className="font-medium">Dr.</span> {prescription.provider.split(' ').slice(1).join(' ')}
            </p>
            <p className="text-sm text-gray-700">{prescription.providerSpecialty}</p>
          </div>
        </div>

        {/* Status Alert */}
        {prescription.status === 'expired' && (
          <div className="rounded border border-gray-400 bg-gray-100 p-4">
            <p className="font-medium text-gray-900">This prescription has expired</p>
            <p className="mt-1 text-sm text-gray-700">
              Please contact your provider to request a new prescription or refill.
            </p>
          </div>
        )}

        {/* Contextual Navigation */}
        {contextualNav.length > 0 && (
          <div className="flex gap-3 border-t border-gray-300 pt-6">
            {contextualNav.map((link) => (
              <Link
                key={link.href}
                to={`${link.href}?rxId=${rxId}`}
                className="rounded bg-gray-900 px-6 py-3 text-white hover:bg-gray-800"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </LayoutFull>
  )
}
