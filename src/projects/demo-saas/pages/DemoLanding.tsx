import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { NavA } from '../../../components/variants/nav/NavA'
import { HeroA } from '../../../components/variants/hero/HeroA'
import { SectionFeatures } from '../../../components/variants/section/SectionFeatures'
import { SectionCta } from '../../../components/variants/section/SectionCta'
import demoData from '../data/demo-saas.json'

export default function DemoLanding() {
  const nav = (
    <NavA
      links={[
        { label: 'Features', href: '#features' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Testimonials', href: '#testimonials' },
      ]}
      logo={demoData.company}
    />
  )

  return (
    <LayoutFull nav={nav}>
      <HeroA
        headline={demoData.hero.title}
        subtext={demoData.hero.subtitle}
        cta={{ label: 'See Demo', href: '/demo/features' }}
      />
      <SectionFeatures
        title="Why ProtoKit"
        features={demoData.features}
      />
      <SectionCta
        title="Ready to build faster?"
        subtitle="Start your first prototype in minutes"
        buttonText="Get Started"
        backgroundColor="gray"
      />
    </LayoutFull>
  )
}
