import Nav from '@/components/nav/Nav'
import Hero from '@/components/hero/Hero'
import StatBand from '@/components/sections/StatBand'
import ServicesSection from '@/components/sections/ServicesSection'
import MethodSection from '@/components/sections/MethodSection'
import FounderSection from '@/components/sections/FounderSection'
import GuaranteeBand from '@/components/sections/GuaranteeBand'
import FinalCTA from '@/components/sections/FinalCTA'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <StatBand />
      <ServicesSection />
      <MethodSection />
      <FounderSection />
      <GuaranteeBand />
      <FinalCTA />
      <Footer />
    </main>
  )
}
