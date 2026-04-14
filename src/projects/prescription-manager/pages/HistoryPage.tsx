import { Link } from 'react-router-dom'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/prescription-manager.json'

export default function HistoryPage() {
  const navProps = {
    logo: data.navigation.logo,
    username: data.navigation.username,
    links: data.navigation.primary,
  }

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="space-y-6 px-6 py-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Request History</h1>
          <p className="mt-2 text-gray-700">Track all your prescription change requests</p>
        </div>

        {/* Request Timeline */}
        <div className="space-y-3">
          {data.requestHistory.map((request, index) => (
            <div key={request.id} className="rounded border border-gray-400 bg-white p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-gray-900">{request.prescriptionName}</h3>
                    <span
                      className={`rounded px-3 py-1 text-sm font-medium ${
                        request.status === 'approved'
                          ? 'border border-gray-400 bg-gray-100 text-gray-900'
                          : request.status === 'pending'
                            ? 'border border-gray-400 bg-white text-gray-900'
                            : 'border border-gray-400 bg-gray-100 text-gray-700'
                      }`}
                    >
                      {request.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-700">{request.requestDescription}</p>
                  <p className="mt-1 text-xs text-gray-600">
                    Submitted on <span className="font-medium">{request.submittedDate}</span> by{' '}
                    <span className="font-medium">{request.provider}</span>
                  </p>
                </div>
              </div>

              {/* Provider Notes */}
              {request.notes && (
                <div className="mt-4 rounded bg-gray-100 p-3">
                  <p className="text-xs font-semibold text-gray-700">PROVIDER NOTES</p>
                  <p className="mt-2 text-sm text-gray-800">{request.notes}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State Message if Needed */}
        {data.requestHistory.length === 0 && (
          <div className="rounded border border-gray-400 bg-gray-100 p-8 text-center">
            <p className="text-gray-700">No requests yet. Make your first request to get started.</p>
            <Link
              to="/pm/prescriptions"
              className="mt-4 inline-block rounded bg-gray-900 px-6 py-2 text-white hover:bg-gray-800"
            >
              View Prescriptions
            </Link>
          </div>
        )}
      </div>
    </LayoutFull>
  )
}
