import { LayoutDashboard } from '../../../components/variants/layout/LayoutDashboard'
import { VariantSlot } from '../../../components/VariantSlot'
import { SectionList } from '../../../components/variants/section/SectionList'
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
  { label: 'Dashboard', active: true },
  { label: 'Browse Lessons', active: false },
  { label: 'My Bookings', active: false },
  { label: 'Settings', active: false },
]

export default function DashboardPage() {
  const parent = (data as any).parent
  const bookings = (data as any).bookings || []
  const lessons = (data as any).lessons || []
  const children = (data as any).children || []

  const upcomingBookings: ListItem[] = bookings
    .filter((b: any) => b.status === 'confirmed')
    .slice(0, 2)
    .map((booking: any) => {
      const lesson = lessons.find((l: any) => l.id === booking.lessonId)
      const child = children.find((c: any) => c.id === booking.childId)
      return {
        id: booking.id,
        label: `${lesson?.title} - ${child?.name}`,
        description: `${lesson?.date} at ${lesson?.time}`,
        meta: lesson?.instructor,
      }
    })

  return (
    <LayoutDashboard
      nav={<VariantSlot category="nav" props={navProps} />}
      sidebar={<VariantSlot category="sidebar" props={{ items: sidebarItems }} />}
    >
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-medium text-gray-800">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-800">Welcome back, {parent.name}. Manage your swimming lessons here.</p>
        </div>

        <div className="bg-gray-100 rounded p-6">
          <h2 className="text-xl font-medium text-gray-800">Upcoming Lessons</h2>
          <p className="text-sm text-gray-800 mt-1">Your scheduled swimming lessons</p>
          {upcomingBookings.length > 0 ? (
            <div className="mt-6">
              <SectionList items={upcomingBookings} />
            </div>
          ) : (
            <div className="mt-6 text-center py-8">
              <p className="text-gray-800">No upcoming lessons. <a href="/swim/lessons" className="font-medium underline">Browse available lessons</a></p>
            </div>
          )}
        </div>

        <div>
          <a href="/swim/lessons" className="inline-block bg-gray-900 text-white px-4 py-2 rounded">
            Book a New Lesson
          </a>
        </div>
      </div>
    </LayoutDashboard>
  )
}
