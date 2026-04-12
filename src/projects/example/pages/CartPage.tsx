import { Link } from 'react-router-dom'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/example.json'

export default function CartPage() {
  const { cart, nav } = data
  return (
    <LayoutFull nav={<VariantSlot category="nav" props={nav} />}>
      <div className="py-12">
        <h1 className="text-3xl font-medium text-gray-800">Your cart</h1>
        <div className="mt-6 border border-gray-400">
          <div className="grid grid-cols-3 border-b border-gray-400 bg-gray-100 px-4 py-2 text-gray-800">
            <span>Item</span>
            <span className="text-center">Qty</span>
            <span className="text-right">Price</span>
          </div>
          {cart.items.map((item) => (
            <div key={item.name} className="grid grid-cols-3 border-b border-gray-400 px-4 py-3 text-gray-800">
              <span>{item.name}</span>
              <span className="text-center">{item.qty}</span>
              <span className="text-right">{item.price}</span>
            </div>
          ))}
          <div className="space-y-1 px-4 py-3 text-right text-gray-800">
            <p>Subtotal: {cart.subtotal}</p>
            <p>Shipping: {cart.shipping}</p>
            <p className="font-medium">Total: {cart.total}</p>
          </div>
        </div>
        <div className="mt-6 flex gap-4">
          <Link to="/product" className="border border-gray-400 px-6 py-3 text-gray-800">
            Back
          </Link>
          <Link to="/confirmation" className="bg-gray-900 px-6 py-3 text-white">
            Checkout
          </Link>
        </div>
      </div>
    </LayoutFull>
  )
}
