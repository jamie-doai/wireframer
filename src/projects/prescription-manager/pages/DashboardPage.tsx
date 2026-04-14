import { Link } from 'react-router-dom'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/prescription-manager.json'

export default function DashboardPage() {
  const navProps = {
    logo: data.navigation.logo,
    username: data.navigation.username,
    links: data.navigation.primary,
  }

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="space-y-8 px-6 py-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {data.navigation.username}</h1>
          <p className="mt-2 text-gray-700">Manage your prescriptions and request changes</p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-4">
          {data.dashboardStats.map((stat) => (
            <div key={stat.title} className="rounded border border-gray-400 bg-gray-100 p-4">
              <p className="text-sm text-gray-700">{stat.title}</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/pm/prescriptions"
              className="rounded border border-gray-900 bg-gray-900 px-4 py-3 text-center text-white hover:bg-gray-800"
            >
              View All Prescriptions
            </Link>
            <Link
              to="/pm/history"
              className="rounded border border-gray-400 bg-white px-4 py-3 text-center text-gray-900 hover:bg-gray-100"
            >
              View Request History
            </Link>
          </div>
        </div>

        {/* Recent Requests */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Recent Requests</h2>
          <div className="space-y-3">
            {data.requestHistory.slice(0, 2).map((request) => (
              <div key={request.id} className="rounded border border-gray-400 bg-white p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{request.prescriptionName}</p>
                    <p className="text-sm text-gray-700">{request.requestDescription}</p>
                  </div>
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </LayoutFull>
  )
}
