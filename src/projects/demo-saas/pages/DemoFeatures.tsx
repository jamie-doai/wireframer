import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { NavA } from '../../../components/variants/nav/NavA'
import { SectionFeatures } from '../../../components/variants/section/SectionFeatures'
import { SectionQuote } from '../../../components/variants/section/SectionQuote'
import demoData from '../data/demo-saas.json'

export default function DemoFeatures() {
  const nav = (
    <NavA
      links={[
        { label: 'Home', href: '/demo/landing' },
        { label: 'Pricing', href: '/demo/pricing' },
        { label: 'Docs', href: '#' },
      ]}
      logo={demoData.company}
    />
  )

  return (
    <LayoutFull nav={nav}>
      <div className="px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-medium text-gray-800">Complete Feature Set</h1>
          <p className="mt-2 text-gray-600">Everything you need to build interactive prototypes fast.</p>
        </div>
      </div>
      <SectionFeatures
        title="Core Features"
        features={demoData.features}
      />
      <SectionQuote
        quote="The best prototyping tool is the one that doesn't get in your way."
        attribution="— ProtoKit Philosophy"
      />
    </LayoutFull>
  )
}
