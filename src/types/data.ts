export type Task = {
  id: string
  projectId: string
  title: string
  description: string
  status: 'pending' | 'in-progress' | 'completed'
  assignee: string
  dueDate: string
  priority: 'low' | 'medium' | 'high'
}

export type Project = {
  id: string
  name: string
  description: string
  status: 'planning' | 'in-progress' | 'completed'
  teamMembers: string[]
  createdAt: string
}

export type TeamMember = {
  id: string
  name: string
  role: string
  email: string
  avatar: string
}

export type TaskManagementData = {
  projects: Project[]
  tasks: Task[]
  team: TeamMember[]
}
