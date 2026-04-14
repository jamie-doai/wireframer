import { Link } from 'react-router-dom'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/prescription-manager.json'

export default function SettingsPage() {
  const navProps = {
    logo: data.navigation.logo,
    username: data.navigation.username,
    links: data.navigation.primary,
  }

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="space-y-6 px-6 py-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="mt-2 text-gray-700">Manage your account and preferences</p>
        </div>

        {/* Profile Section */}
        <div className="space-y-4">
          <h2 className="font-semibold text-gray-900">Profile</h2>
          <div className="rounded border border-gray-400 bg-white p-6">
            <div className="space-y-4">
              <div>
                <label className="block">
                  <span className="text-sm font-medium text-gray-700">Full Name</span>
                  <input
                    type="text"
                    defaultValue={data.navigation.username}
                    className="mt-2 w-full rounded border border-gray-400 px-3 py-2 text-gray-900"
                    disabled
                  />
                </label>
              </div>
              <div>
                <label className="block">
                  <span className="text-sm font-medium text-gray-700">Email</span>
                  <input
                    type="email"
                    defaultValue="jamie.chen@example.com"
                    className="mt-2 w-full rounded border border-gray-400 px-3 py-2 text-gray-900"
                    disabled
                  />
                </label>
              </div>
              <div>
                <label className="block">
                  <span className="text-sm font-medium text-gray-700">Date of Birth</span>
                  <input
                    type="text"
                    defaultValue="June 15, 1985"
                    className="mt-2 w-full rounded border border-gray-400 px-3 py-2 text-gray-900"
                    disabled
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="space-y-4">
          <h2 className="font-semibold text-gray-900">Notifications</h2>
          <div className="rounded border border-gray-400 bg-white p-6 space-y-4">
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="text-gray-900">Email when provider responds to requests</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="text-gray-900">Prescription refill reminders</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" className="w-4 h-4" />
              <span className="text-gray-900">Weekly health digest</span>
            </label>
          </div>
        </div>

        {/* Linked Providers Section */}
        <div className="space-y-4">
          <h2 className="font-semibold text-gray-900">Linked Providers</h2>
          <div className="space-y-2">
            {['Dr. Sarah Mitchell', 'Dr. James Rodriguez', 'Dr. Lisa Chen'].map((provider) => (
              <div key={provider} className="rounded border border-gray-400 bg-white p-4 flex justify-between items-center">
                <span className="text-gray-900">{provider}</span>
                <button className="text-xs font-medium text-gray-700 hover:underline">Unlink</button>
              </div>
            ))}
          </div>
          <button className="rounded border border-gray-400 bg-white px-4 py-2 text-gray-900 hover:bg-gray-50 text-sm font-medium">
            Add Provider
          </button>
        </div>

        {/* Save Button */}
        <div className="flex gap-3 border-t border-gray-300 pt-6">
          <button className="rounded bg-gray-900 px-6 py-3 text-white hover:bg-gray-800">
            Save Changes
          </button>
          <Link
            to="/pm/dashboard"
            className="rounded border border-gray-400 bg-white px-6 py-3 text-gray-900 hover:bg-gray-100"
          >
            Cancel
          </Link>
        </div>
      </div>
    </LayoutFull>
  )
}
