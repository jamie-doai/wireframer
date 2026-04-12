import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { NavA } from '../../../components/variants/nav/NavA'
import { SectionFaq } from '../../../components/variants/section/SectionFaq'
import demoData from '../data/demo-saas.json'

export default function DemoHelp() {
  const nav = (
    <NavA
      links={[
        { label: 'Home', href: '/demo/landing' },
        { label: 'Pricing', href: '/demo/pricing' },
        { label: 'Contact', href: '#' },
      ]}
      logo={demoData.company}
    />
  )

  return (
    <LayoutFull nav={nav}>
      <div className="px-6 py-12">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-medium text-gray-800">Help Center</h1>
          <p className="mt-2 text-gray-600">Find answers to common questions</p>
        </div>
      </div>
      <SectionFaq
        title="Frequently Asked Questions"
        items={demoData.faqItems}
      />
    </LayoutFull>
  )
}
