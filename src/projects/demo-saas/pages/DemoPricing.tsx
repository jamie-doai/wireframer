import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { NavA } from '../../../components/variants/nav/NavA'
import { SectionPricing } from '../../../components/variants/section/SectionPricing'
import demoData from '../data/demo-saas.json'

export default function DemoPricing() {
  const nav = (
    <NavA
      links={[
        { label: 'Home', href: '/demo/landing' },
        { label: 'Features', href: '/demo/features' },
        { label: 'Contact', href: '#' },
      ]}
      logo={demoData.company}
    />
  )

  return (
    <LayoutFull nav={nav}>
      <div className="px-6 py-12">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-medium text-gray-800">Simple, Transparent Pricing</h1>
          <p className="mt-2 text-gray-600">Choose the plan that works for you</p>
        </div>
      </div>
      <SectionPricing
        title="Plans"
        plans={demoData.plans}
      />
    </LayoutFull>
  )
}
