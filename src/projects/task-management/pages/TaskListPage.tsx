import { useNavigate } from 'react-router-dom'
import { LayoutDashboard } from '../../../components/variants/layout/LayoutDashboard'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/task-management.json'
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
  { label: 'Dashboard', active: false },
  { label: 'Task List', active: true },
  { label: 'Projects', active: false },
  { label: 'Team', active: false },
  { label: 'Settings', active: false },
]

export default function TaskListPage() {
  const navigate = useNavigate()
  const tasks = (data as any).tasks || []

  const handleTaskClick = () => {
    navigate('/tm/task-detail')
  }

  const statusBadge = (status: string) => {
    const colors: Record<string, string> = {
      'completed': 'bg-gray-200',
      'in-progress': 'bg-gray-100',
      'pending': 'bg-gray-300',
    }
    return colors[status] || 'bg-gray-100'
  }

  return (
    <LayoutDashboard
      nav={<VariantSlot category="nav" props={navProps} />}
      sidebar={<VariantSlot category="sidebar" props={{ items: sidebarItems }} />}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-medium text-gray-800">Tasks</h1>
          <p className="mt-1 text-sm text-gray-800">Manage all tasks across your projects</p>
        </div>

        <div className="space-y-2 border border-gray-400">
          {tasks.length === 0 ? (
            <div className="p-6 text-center">
              <p className="text-gray-800">No tasks found</p>
            </div>
          ) : (
            tasks.map((task: Task) => (
              <button
                key={task.id}
                onClick={handleTaskClick}
                className="w-full border-b border-gray-400 bg-white px-6 py-4 text-left transition hover:bg-gray-100 last:border-b-0"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800">{task.title}</h3>
                    <p className="mt-1 text-sm text-gray-800">{task.description}</p>
                  </div>
                  <div className="ml-4 flex items-center gap-2">
                    <span className={`rounded px-3 py-1 text-xs font-medium text-gray-800 ${statusBadge(task.status)}`}>
                      {task.status}
                    </span>
                    <span className="text-xs text-gray-800">Due: {task.dueDate}</span>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </LayoutDashboard>
  )
}
