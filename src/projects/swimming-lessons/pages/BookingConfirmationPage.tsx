import { LayoutCentered } from '../../../components/variants/layout/LayoutCentered'
import { VariantSlot } from '../../../components/VariantSlot'

const navProps = {
  logo: 'SwimClub',
  username: 'Emma Johnson',
  links: [
    { label: 'Dashboard', href: '/swim/dashboard' },
    { label: 'Browse Lessons', href: '/swim/lessons' },
    { label: 'My Bookings', href: '/swim/bookings' },
  ],
}

export default function BookingConfirmationPage() {
  return (
    <LayoutCentered nav={<VariantSlot category="nav" props={navProps} />}>
      <div className="text-center space-y-6 py-12">
        <div className="text-5xl">✓</div>

        <div>
          <h1 className="text-3xl font-medium text-gray-800">Booking Confirmed!</h1>
          <p className="mt-2 text-gray-800">Your swimming lesson has been booked successfully</p>
        </div>

        <div className="bg-gray-100 rounded p-6 text-left space-y-3">
          <div>
            <p className="text-sm text-gray-800">Booking Reference</p>
            <p className="text-lg font-medium text-gray-800">SWL-2026-001</p>
          </div>
          <div>
            <p className="text-sm text-gray-800">What's Next?</p>
            <p className="text-gray-800">A confirmation email has been sent to your registered email address. You can view your bookings in the "My Bookings" section of your dashboard.</p>
          </div>
        </div>

        <div className="flex gap-3 justify-center pt-4">
          <a href="/swim/dashboard" className="border border-gray-400 text-gray-800 px-6 py-2 rounded">
            Back to Dashboard
          </a>
          <a href="/swim/lessons" className="bg-gray-900 text-white px-6 py-2 rounded">
            Book Another Lesson
          </a>
        </div>
      </div>
    </LayoutCentered>
  )
}
