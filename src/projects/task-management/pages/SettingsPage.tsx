import { LayoutDashboard } from '../../../components/variants/layout/LayoutDashboard'
import { VariantSlot } from '../../../components/VariantSlot'

const navProps = {
  logo: 'TaskFlow',
  username: 'Sarah Chen',
  links: [
    { label: 'Dashboard', href: '/tm/dashboard' },
    { label: 'Tasks', href: '/tm/tasks' },
  ],
}

const sidebarItems = [
  { label: 'Dashboard', active: false },
  { label: 'Task List', active: false },
  { label: 'Projects', active: false },
  { label: 'Team', active: false },
  { label: 'Settings', active: true },
]

export default function SettingsPage() {
  return (
    <LayoutDashboard
      nav={<VariantSlot category="nav" props={navProps} />}
      sidebar={<VariantSlot category="sidebar" props={{ items: sidebarItems }} />}
    >
      <div className="space-y-8 max-w-2xl">
        <div>
          <h1 className="text-3xl font-medium text-gray-800">Settings</h1>
          <p className="mt-1 text-sm text-gray-800">Manage your account and project preferences</p>
        </div>

        <div className="border border-gray-400 bg-gray-100">
          <div className="border-b border-gray-400 px-6 py-4">
            <h2 className="font-medium text-gray-800">Account Settings</h2>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-800">Email</label>
              <input
                type="email"
                disabled
                value="sarah@company.com"
                className="mt-2 w-full border border-gray-400 bg-white px-3 py-2 text-gray-800 disabled:bg-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-800">Name</label>
              <input
                type="text"
                disabled
                value="Sarah Chen"
                className="mt-2 w-full border border-gray-400 bg-white px-3 py-2 text-gray-800 disabled:bg-gray-100"
              />
            </div>
          </div>
        </div>

        <div className="border border-gray-400 bg-gray-100">
          <div className="border-b border-gray-400 px-6 py-4">
            <h2 className="font-medium text-gray-800">Notification Preferences</h2>
          </div>
          <div className="p-6 space-y-3">
            <label className="flex items-center gap-3 text-sm text-gray-800">
              <input type="checkbox" defaultChecked disabled className="border border-gray-400" />
              Email me on task assignments
            </label>
            <label className="flex items-center gap-3 text-sm text-gray-800">
              <input type="checkbox" defaultChecked disabled className="border border-gray-400" />
              Email me on project updates
            </label>
            <label className="flex items-center gap-3 text-sm text-gray-800">
              <input type="checkbox" disabled className="border border-gray-400" />
              Daily digest email
            </label>
          </div>
        </div>

        <div className="border border-gray-400 bg-gray-100">
          <div className="border-b border-gray-400 px-6 py-4">
            <h2 className="font-medium text-gray-800">Danger Zone</h2>
          </div>
          <div className="p-6">
            <button
              disabled
              className="border border-gray-400 bg-white px-4 py-2 text-sm font-medium text-gray-800 disabled:bg-gray-100"
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </LayoutDashboard>
  )
}
