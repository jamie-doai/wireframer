import { Link } from 'react-router-dom'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/example.json'

export default function ProductPage() {
  const { product, nav } = data
  return (
    <LayoutFull nav={<VariantSlot category="nav" props={nav} />}>
      <div className="py-12">
        <h1 className="text-3xl font-medium text-gray-800">{product.name}</h1>
        <p className="mt-2 text-2xl text-gray-800">{product.price}</p>
        <p className="mt-4 max-w-xl text-gray-800">{product.description}</p>
        <ul className="mt-4 space-y-1">
          {product.specs.map((spec) => (
            <li key={spec} className="text-gray-800 before:mr-2 before:content-['—']">
              {spec}
            </li>
          ))}
        </ul>
        <Link to="/cart" className="mt-8 inline-block bg-gray-900 px-6 py-3 text-white">
          Add to cart
        </Link>
      </div>
    </LayoutFull>
  )
}
