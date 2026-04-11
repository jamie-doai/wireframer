import { Button } from '../../ui/Button'

export const meta = {
  category: 'section',
  label: 'Pricing plans with features',
}

type PricingPlan = {
  name: string
  price: number
  unit: string
  description: string
  features: string[]
  buttonText: string
}

type SectionPricingProps = {
  title: string
  plans: PricingPlan[]
}

export function SectionPricing({ title, plans }: SectionPricingProps) {
  return (
    <section className="border-y border-gray-400 bg-gray-100 px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-2xl font-medium text-gray-800">{title}</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {plans.map((plan, idx) => (
            <div key={idx} className="border border-gray-400 bg-white p-6">
              <h3 className="text-lg font-medium text-gray-800">{plan.name}</h3>
              <div className="mt-4">
                <p className="text-3xl font-medium text-gray-800">${plan.price}</p>
                <p className="text-xs text-gray-600">{plan.unit}</p>
              </div>
              <p className="mt-4 text-sm text-gray-800">{plan.description}</p>
              <div className="mt-6 space-y-2 border-t border-gray-400 pt-6">
                {plan.features.map((feature, fidx) => (
                  <p key={fidx} className="text-xs text-gray-800">{feature}</p>
                ))}
              </div>
              <div className="mt-6">
                <Button>{plan.buttonText}</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SectionPricing
