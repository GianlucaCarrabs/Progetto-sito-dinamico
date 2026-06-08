import Hero from '../components/sections/Hero'
import ProductExploded from '../components/sections/ProductExploded'
import SoundSection from '../components/sections/SoundSection'
import Gallery from '../components/sections/Gallery'
import Specs from '../components/sections/Specs'
import GlobalMap from '../components/sections/GlobalMap'
import ColorConfigurator from '../components/sections/ColorConfigurator'
import Testimonials from '../components/sections/Testimonials'
import CTASection from '../components/sections/CTASection'

export default function Home() {
  return (
    <main>
      <Hero />
      <ProductExploded />
      <SoundSection />
      <Gallery />
      <Specs />
      <GlobalMap />
      <ColorConfigurator />
      <Testimonials />
      <CTASection />
    </main>
  )
}
