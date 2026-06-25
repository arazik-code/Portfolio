'use client'

import dynamic from 'next/dynamic'
import { useState, useEffect } from 'react'
import HeroContent from './HeroContent'

const Ferrofluid = dynamic(() => import('./Ferrofluid'), { ssr: false })

const CssBg = () => (
  <div className="hero-bg-fallback" style={{ position: 'absolute', inset: 0 }} />
)

export default function Hero() {
  const [showCanvas, setShowCanvas] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setShowCanvas(fine && !rm)
    setReducedMotion(rm)
  }, [])

  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        {showCanvas ? (
          <Ferrofluid
            colors={['#B388FF', '#7C5CBF', '#FFD54F']}
            speed={0.3}
            scale={1.2}
            turbulence={0.8}
            fluidity={0.15}
            rimWidth={0.18}
            sharpness={3}
            shimmer={1.2}
            glow={1.8}
            flowDirection="down"
            opacity={0.6}
            mouseInteraction={true}
            mouseStrength={0.8}
            mouseRadius={0.3}
            mixBlendMode="screen"
          />
        ) : (
          <CssBg />
        )}
      </div>
      <div className="hero-grid" aria-hidden="true" />
      <HeroContent />
    </section>
  )
}
