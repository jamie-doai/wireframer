import { NavA } from '../components/variants/nav/NavA'
import { LayoutFull } from '../components/variants/layout/LayoutFull'
import { HeroA } from '../components/variants/hero/HeroA'

const nav = <NavA logo="Acme Co" links={[{ label: 'Home', href: '/' }, { label: 'Example', href: '/example' }]} />

export default function ExamplePage() {
  return (
    <LayoutFull nav={nav}>
      <HeroA
        headline="Welcome to the example screen"
        subtext="This page verifies that the three starter variants render correctly in the wireframe palette."
        cta={{ label: 'Get started', href: '/' }}
      />
    </LayoutFull>
  )
}
