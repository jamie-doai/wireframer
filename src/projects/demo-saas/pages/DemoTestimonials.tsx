import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { NavA } from '../../../components/variants/nav/NavA'
import { SectionTestimonial } from '../../../components/variants/section/SectionTestimonial'
import { SectionStats } from '../../../components/variants/section/SectionStats'
import { SectionPartners } from '../../../components/variants/section/SectionPartners'
import demoData from '../data/demo-saas.json'

export default function DemoTestimonials() {
  const nav = (
    <NavA
      links={[
        { label: 'Home', href: '/demo/landing' },
        { label: 'Pricing', href: '/demo/pricing' },
        { label: 'Blog', href: '#' },
      ]}
      logo={demoData.company}
    />
  )

  return (
    <LayoutFull nav={nav}>
      <div className="px-6 py-12">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-medium text-gray-800">Customer Stories</h1>
          <p className="mt-2 text-gray-600">See how teams use ProtoKit to ship faster</p>
        </div>
      </div>
      <SectionTestimonial
        title="What users are saying"
        testimonials={demoData.testimonials}
      />
      <SectionStats
        title="By the Numbers"
        stats={demoData.stats}
      />
      <SectionPartners
        title="Built with"
        partners={demoData.partners}
      />
    </LayoutFull>
  )
}
