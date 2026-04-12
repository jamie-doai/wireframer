import { useNavigate } from 'react-router-dom'
import { LayoutDashboard } from '../../../components/variants/layout/LayoutDashboard'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/task-management.json'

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
  { label: 'Task List', active: true },
  { label: 'Projects', active: false },
  { label: 'Team', active: false },
  { label: 'Settings', active: false },
]

export default function TaskDetailPage() {
  const navigate = useNavigate()

  const task = ((data as any).tasks?.[1] || null) as any

  if (!task) {
    return (
      <LayoutDashboard
        nav={<VariantSlot category="nav" props={navProps} />}
        sidebar={<VariantSlot category="sidebar" props={{ items: sidebarItems }} />}
      >
        <p className="text-gray-800">Task not found</p>
      </LayoutDashboard>
    )
  }

  const assignee = (data as any).team?.find((u: any) => u.id === task.assignee)
  const project = (data as any).projects?.find((p: any) => p.id === task.projectId)

  return (
    <LayoutDashboard
      nav={<VariantSlot category="nav" props={navProps} />}
      sidebar={<VariantSlot category="sidebar" props={{ items: sidebarItems }} />}
    >
      <div className="space-y-8">
        <div>
          <button
            onClick={() => navigate('/tm/tasks')}
            className="text-sm text-gray-800 underline"
          >
            ← Back to tasks
          </button>
          <h1 className="mt-4 text-3xl font-medium text-gray-800">{task.title}</h1>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <div className="border border-gray-400 bg-gray-100 p-6">
              <h2 className="font-medium text-gray-800">Description</h2>
              <p className="mt-4 text-gray-800">{task.description}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-gray-400 bg-gray-100 p-4">
              <label className="text-xs font-medium text-gray-800">Project</label>
              <p className="mt-2 text-gray-800">{project?.name || 'Unknown'}</p>
            </div>

            <div className="border border-gray-400 bg-gray-100 p-4">
              <label className="text-xs font-medium text-gray-800">Assignee</label>
              <p className="mt-2 text-gray-800">{assignee?.name || 'Unassigned'}</p>
            </div>

            <div className="border border-gray-400 bg-gray-100 p-4">
              <label className="text-xs font-medium text-gray-800">Status</label>
              <p className="mt-2 capitalize text-gray-800">{task.status}</p>
            </div>

            <div className="border border-gray-400 bg-gray-100 p-4">
              <label className="text-xs font-medium text-gray-800">Due Date</label>
              <p className="mt-2 text-gray-800">{task.dueDate}</p>
            </div>

            <div className="border border-gray-400 bg-gray-100 p-4">
              <label className="text-xs font-medium text-gray-800">Priority</label>
              <p className="mt-2 capitalize text-gray-800">{task.priority}</p>
            </div>
          </div>
        </div>
      </div>
    </LayoutDashboard>
  )
}
