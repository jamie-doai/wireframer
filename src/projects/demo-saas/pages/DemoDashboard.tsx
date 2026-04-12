import { SidebarA } from '../../../components/variants/sidebar/SidebarA'
import { SectionStats } from '../../../components/variants/section/SectionStats'
import { TableB } from '../../../components/variants/table/TableB'
import type { TableColumn } from '../../../components/ui/types'
import demoData from '../data/demo-saas.json'

export default function DemoDashboard() {
  const sidebarItems = [
    { label: 'Dashboard', icon: '📊', active: true },
    { label: 'Prototypes', icon: '🎨', active: false },
    { label: 'Team', icon: '👥', active: false },
    { label: 'Settings', icon: '⚙️', active: false },
    { label: 'Help', icon: '❓', active: false },
  ]

  const userColumns: TableColumn<(typeof demoData.dashboardUsers)[0]>[] = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { key: 'status', label: 'Status' },
  ]

  return (
    <SidebarA items={sidebarItems}>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-medium text-gray-800">Dashboard</h1>
          <p className="mt-1 text-gray-600">Welcome back! Here's your account overview.</p>
        </div>

        <SectionStats
          title="Your Activity"
          stats={demoData.dashboardStats}
        />

        <div>
          <h2 className="mb-4 text-xl font-medium text-gray-800">Team Members</h2>
          <TableB
            columns={userColumns}
            rows={demoData.dashboardUsers}
          />
        </div>
      </div>
    </SidebarA>
  )
}
