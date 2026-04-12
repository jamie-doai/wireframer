import { LayoutDashboard } from '../../../components/variants/layout/LayoutDashboard'
import { VariantSlot } from '../../../components/VariantSlot'
import { SectionStats } from '../../../components/variants/section/SectionStats'
import { SectionList } from '../../../components/variants/section/SectionList'
import data from '../data/task-management.json'
import type { ListItem } from '../../../components/ui/types'
import type { Task } from '../../../types/data'

const navProps = {
  logo: 'TaskFlow',
  username: 'Sarah Chen',
  links: [
    { label: 'Dashboard', href: '/tm/dashboard' },
    { label: 'Tasks', href: '/tm/tasks' },
  ],
}

const sidebarItems = [
  { label: 'Dashboard', active: true },
  { label: 'Task List', active: false },
  { label: 'Projects', active: false },
  { label: 'Team', active: false },
  { label: 'Settings', active: false },
]

export default function DashboardPage() {
  const tasks = (data as any).tasks || []
  const projects = (data as any).projects || []
  const team = (data as any).team || []

  const stats = [
    { title: 'Active Projects', value: projects.filter((p: any) => p.status === 'in-progress').length },
    { title: 'Open Tasks', value: tasks.filter((t: Task) => t.status !== 'completed').length },
    { title: 'Team Members', value: team.length },
  ]

  const recentTasks: ListItem[] = tasks.slice(0, 3).map((task: Task) => ({
    id: task.id,
    label: task.title,
    description: team.find((u: any) => u.id === task.assignee)?.name || 'Unassigned',
    meta: task.status,
  }))

  return (
    <LayoutDashboard
      nav={<VariantSlot category="nav" props={navProps} />}
      sidebar={<VariantSlot category="sidebar" props={{ items: sidebarItems }} />}
    >
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-medium text-gray-800">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-800">Welcome back, Sarah. Here's your project overview.</p>
        </div>

        <SectionStats
          title="Overview"
          description="Key metrics for your projects"
          stats={stats}
        />

        <div>
          <h2 className="text-xl font-medium text-gray-800">Recent Tasks</h2>
          <p className="text-sm text-gray-800">Latest tasks across all projects</p>
          <div className="mt-6">
            <SectionList items={recentTasks} />
          </div>
        </div>
      </div>
    </LayoutDashboard>
  )
}
