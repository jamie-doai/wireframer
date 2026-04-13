import { LayoutDashboard } from '../../../components/variants/layout/LayoutDashboard'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/swimming-lessons.json'
import type { ListItem } from '../../../components/ui/types'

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

export default function BrowseLessonsPage() {
  const lessons = (data as any).lessons || []

  const lessonItems: ListItem[] = lessons.map((lesson: any) => ({
    id: lesson.id,
    label: lesson.title,
    description: `${lesson.date} at ${lesson.time} with ${lesson.instructor}`,
    meta: `${lesson.level} • ${lesson.enrolled}/${lesson.capacity} enrolled • ${lesson.price}`,
  }))

  return (
    <LayoutDashboard
      nav={<VariantSlot category="nav" props={navProps} />}
      sidebar={<VariantSlot category="sidebar" props={{ items: sidebarItems }} />}
    >
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-medium text-gray-800">Browse Lessons</h1>
          <p className="mt-1 text-sm text-gray-800">Select a lesson to book for your child</p>
        </div>

        <div className="space-y-4">
          {lessonItems.map((item) => (
            <a
              key={item.id}
              href={`/swim/lesson-detail?id=${item.id}`}
              className="block border border-gray-400 rounded p-4 hover:bg-gray-100 cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800">{item.label}</h3>
                  <p className="text-sm text-gray-800 mt-1">{item.description}</p>
                  <p className="text-xs text-gray-800 mt-2">{item.meta}</p>
                </div>
                <span className="text-gray-800 ml-4">→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </LayoutDashboard>
  )
}
