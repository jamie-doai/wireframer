import { Link } from 'react-router-dom'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/prescription-manager.json'

export default function PrescriptionsPage() {
  const navProps = {
    logo: data.navigation.logo,
    username: data.navigation.username,
    links: data.navigation.primary,
  }

  const contextualNav = data.navigation.contextual?.['/pm/prescriptions'] || []

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="space-y-6 px-6 py-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Your Prescriptions</h1>
          <p className="mt-2 text-gray-700">Click on a prescription to view details or request changes</p>
        </div>

        {/* Prescriptions List */}
        <div className="space-y-3">
          {data.prescriptions.map((rx) => (
            <Link
              key={rx.id}
              to={`/pm/prescription-detail?id=${rx.id}`}
              className="block rounded border border-gray-400 bg-white p-4 hover:bg-gray-50"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{rx.name}</h3>
                  <p className="mt-1 text-sm text-gray-700">{rx.dosage} • {rx.frequency}</p>
                  <p className="mt-2 text-xs text-gray-600">
                    Provider: <span className="font-medium">{rx.provider}</span>
                  </p>
                  <div className="mt-3 flex gap-3 text-xs">
                    <span className="rounded bg-gray-100 px-2 py-1 text-gray-800">
                      {rx.refillsRemaining} refills
                    </span>
                    <span
                      className={`rounded px-2 py-1 ${
                        rx.status === 'active'
                          ? 'bg-gray-100 text-gray-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {rx.status}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-600">Next refill</p>
                  <p className="font-medium text-gray-900">{rx.nextRefillDate}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Contextual Navigation */}
        {contextualNav.length > 0 && (
          <div className="mt-8 flex gap-3 border-t border-gray-300 pt-6">
            {contextualNav.map((link) => (
              <Link
                key={link.href}
                to={link.href}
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
