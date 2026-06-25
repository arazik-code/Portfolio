'use client'

import dynamic from 'next/dynamic'
import HeroContent from './HeroContent'

// Lazy-loaded WebGL atmosphere — SSR disabled (Three.js needs browser context)
const HeroCanvas = dynamic(() => import('./HeroCanvas'), {
  ssr: false,
  loading: () => <div className="hero-bg-fallback" style={{ position: 'absolute', inset: 0 }} />,
})

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* WebGL atmosphere (CSS fallback during load / on mobile) */}
      <div className="hero-bg">
        <HeroCanvas />
      </div>

      {/* Faint grid texture overlay */}
      <div className="hero-grid" aria-hidden="true" />

      {/* Staggered entrance content */}
      <HeroContent />
    </section>
  )
}
