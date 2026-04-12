import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { HeroA } from '../../../components/variants/hero/HeroA'
import { VariantSlot } from '../../../components/VariantSlot'

const navProps = {
  logo: 'Acme Co',
  username: 'Alex M',
  links: [{ label: 'Home', href: '/' }, { label: 'Example', href: '/example' }],
}

export default function ExamplePage() {
  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      <HeroA
        headline="Welcome to the example screen"
        subtext="This page verifies that the three starter variants render correctly in the wireframe palette."
        cta={{ label: 'Continue to product', href: '/product' }}
      />
    </LayoutFull>
  )
}
