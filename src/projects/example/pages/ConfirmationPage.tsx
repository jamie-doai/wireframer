import { Link } from 'react-router-dom'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/example.json'

export default function ConfirmationPage() {
  const { confirmation, nav } = data
  return (
    <LayoutFull nav={<VariantSlot category="nav" props={nav} />}>
      <div className="py-12">
        <h1 className="text-3xl font-medium text-gray-800">{confirmation.message}</h1>
        <p className="mt-4 text-gray-800">Order number: {confirmation.orderNumber}</p>
        <p className="mt-1 text-gray-800">Estimated delivery: {confirmation.estimatedDelivery}</p>
        <Link to="/" className="mt-8 inline-block border border-gray-400 px-6 py-3 text-gray-800">
          Back to home
        </Link>
      </div>
    </LayoutFull>
  )
}
