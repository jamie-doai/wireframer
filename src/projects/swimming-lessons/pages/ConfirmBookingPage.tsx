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

export default function ConfirmBookingPage() {
  const parent = (data as any).parent
  const lessonId = 'lesson-001'
  const childId = 'child-001'
  const lessons = (data as any).lessons || []
  const children = (data as any).children || []

  const lesson = lessons.find((l: any) => l.id === lessonId)
  const child = children.find((c: any) => c.id === childId)

  return (
    <LayoutDashboard
      nav={<VariantSlot category="nav" props={navProps} />}
      sidebar={<VariantSlot category="sidebar" props={{ items: sidebarItems }} />}
    >
      <div className="space-y-8 max-w-2xl">
        <div>
          <h1 className="text-3xl font-medium text-gray-800">Confirm Booking</h1>
          <p className="mt-1 text-sm text-gray-800">Review your booking details before completing</p>
        </div>

        <div className="bg-gray-100 rounded p-6 space-y-6">
          <div>
            <h2 className="font-medium text-gray-800 mb-4">Lesson Details</h2>
            <div className="bg-white border border-gray-400 rounded p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-800">Lesson</span>
                <span className="font-medium text-gray-800">{lesson?.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-800">Instructor</span>
                <span className="font-medium text-gray-800">{lesson?.instructor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-800">Date & Time</span>
                <span className="font-medium text-gray-800">{lesson?.date}, {lesson?.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-800">Duration</span>
                <span className="font-medium text-gray-800">{lesson?.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-800">Location</span>
                <span className="font-medium text-gray-800">{lesson?.pool}</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-medium text-gray-800 mb-4">Student</h2>
            <div className="bg-white border border-gray-400 rounded p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-800">Name</span>
                <span className="font-medium text-gray-800">{child?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-800">Age</span>
                <span className="font-medium text-gray-800">{child?.age}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-800">Level</span>
                <span className="font-medium text-gray-800 capitalize">{child?.level}</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-medium text-gray-800 mb-4">Pricing</h2>
            <div className="bg-white border border-gray-400 rounded p-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-800">Total</span>
                <span className="text-xl font-medium text-gray-800">{lesson?.price}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <a href="/swim/lesson-detail" className="flex-1 border border-gray-400 text-gray-800 px-4 py-2 rounded text-center">
              Back
            </a>
            <a href="/swim/confirmation" className="flex-1 bg-gray-900 text-white px-4 py-2 rounded text-center">
              Complete Booking
            </a>
          </div>
        </div>
      </div>
    </LayoutDashboard>
  )
}
