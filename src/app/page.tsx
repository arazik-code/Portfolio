import Nav from '@/components/nav/Nav'
import Hero from '@/components/hero/Hero'
import StatBand from '@/components/sections/StatBand'
import ServicesSection from '@/components/sections/ServicesSection'
import MethodSection from '@/components/sections/MethodSection'
import ProofSection from '@/components/sections/ProofSection'
import FounderSection from '@/components/sections/FounderSection'
import GuaranteeBand from '@/components/sections/GuaranteeBand'
import FinalCTA from '@/components/sections/FinalCTA'
import Footer from '@/components/sections/Footer'
import LightPillarBg from '@/components/backgrounds/LightPillarBg'

export default function Home() {
  return (
    <>
      <LightPillarBg />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Nav />
        <Hero />
        <StatBand />
        <ServicesSection />
        <MethodSection />
        <ProofSection />
        <FounderSection />
        <GuaranteeBand />
        <FinalCTA />
        <Footer />
      </main>
    </>
  )
}
