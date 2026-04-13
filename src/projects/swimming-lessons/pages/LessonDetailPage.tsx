import { LayoutDashboard } from '../../../components/variants/layout/LayoutDashboard'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/swimming-lessons.json'

const navProps = {
  logo: 'SwimClub',
  username: 'Emma Johnson',
  links: [
    { label: 'Dashboard', href: '/swim/dashboard' },
    { label: 'Browse Lessons', href: '/swim/lessons' },
    { label: 'My Bookings', href: '/swim/bookings' },
  ],
}

const sidebarItems = [
  { label: 'Dashboard', active: false },
  { label: 'Browse Lessons', active: true },
  { label: 'My Bookings', active: false },
  { label: 'Settings', active: false },
]

export default function LessonDetailPage() {
  // In a real app, would get lesson ID from URL params
  const lessonId = 'lesson-001'
  const lessons = (data as any).lessons || []
  const children = (data as any).children || []

  const lesson = lessons.find((l: any) => l.id === lessonId)
  const selectedChild = children[0]

  if (!lesson) {
    return <div>Lesson not found</div>
  }

  return (
    <LayoutDashboard
      nav={<VariantSlot category="nav" props={navProps} />}
      sidebar={<VariantSlot category="sidebar" props={{ items: sidebarItems }} />}
    >
      <div className="space-y-8">
        <div>
          <a href="/swim/lessons" className="text-gray-800 text-sm mb-4 inline-block">← Back to Lessons</a>
          <h1 className="text-3xl font-medium text-gray-800">{lesson.title}</h1>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="bg-gray-100 rounded p-6">
            <h2 className="font-medium text-gray-800 mb-4">Lesson Details</h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-800">Date</p>
                <p className="font-medium text-gray-800">{lesson.date}</p>
              </div>
              <div>
                <p className="text-gray-800">Time</p>
                <p className="font-medium text-gray-800">{lesson.time}</p>
              </div>
              <div>
                <p className="text-gray-800">Duration</p>
                <p className="font-medium text-gray-800">{lesson.duration}</p>
              </div>
              <div>
                <p className="text-gray-800">Instructor</p>
                <p className="font-medium text-gray-800">{lesson.instructor}</p>
              </div>
              <div>
                <p className="text-gray-800">Pool</p>
                <p className="font-medium text-gray-800">{lesson.pool}</p>
              </div>
              <div>
                <p className="text-gray-800">Level</p>
                <p className="font-medium text-gray-800 capitalize">{lesson.level}</p>
              </div>
              <div>
                <p className="text-gray-800">Availability</p>
                <p className="font-medium text-gray-800">{lesson.enrolled}/{lesson.capacity} enrolled</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 rounded p-6">
            <h2 className="font-medium text-gray-800 mb-4">Select Child</h2>
            <div className="space-y-3">
              {children.map((child: any) => (
                <label key={child.id} className="flex items-center p-3 border border-gray-400 rounded cursor-pointer hover:bg-white">
                  <input type="radio" name="child" defaultChecked={child.id === selectedChild.id} className="mr-3" />
                  <div>
                    <p className="font-medium text-gray-800">{child.name}</p>
                    <p className="text-sm text-gray-800">Age {child.age} • {child.level}</p>
                  </div>
                </label>
              ))}
            </div>

            <div className="mt-8 flex gap-3">
              <a href="/swim/lessons" className="flex-1 border border-gray-400 text-gray-800 px-4 py-2 rounded text-center">
                Cancel
              </a>
              <a href="/swim/confirm" className="flex-1 bg-gray-900 text-white px-4 py-2 rounded text-center">
                Next
              </a>
            </div>
          </div>
        </div>
      </div>
    </LayoutDashboard>
  )
}
