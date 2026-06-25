'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Cpu, Lock, ShieldCheck, TrendingUp, ArrowRight } from '@/components/icons/Icons'
import type { ComponentType, SVGProps } from 'react'
import dynamic from 'next/dynamic'
import { useI18n } from '@/lib/i18n'

const RippleGrid = dynamic(() => import('@/components/backgrounds/RippleGrid'), { ssr: false })

const CARD_META = [
  { id: 'automate', Icon: Cpu, accent: '#7C8CFF', glow: 'rgba(124,140,255,0.12)' },
  { id: 'secure', Icon: Lock, accent: '#FF6B9D', glow: 'rgba(255,107,157,0.12)' },
  { id: 'comply', Icon: ShieldCheck, accent: '#B388FF', glow: 'rgba(179,136,255,0.1)' },
  { id: 'recover', Icon: TrendingUp, accent: '#FFD54F', glow: 'rgba(255,213,79,0.1)' },
]

function ServiceCard({ card, index }: { card: typeof CARD_META[0] & { eyebrow: string; headline: string; outcome: string; price: string; guarantee: string; cta: string }; index: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    function onMove(e: MouseEvent) {
      const r = el!.getBoundingClientRect()
      el!.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
      el!.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
    }
    el.addEventListener('mousemove', onMove)
    return () => el.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <motion.div
      ref={ref}
      className="service-card"
      style={{ '--card-accent': card.accent, '--card-glow': card.glow } as React.CSSProperties}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-6%' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="card-icon" style={{ color: card.accent }}>
        <card.Icon size={22} />
      </div>
      <p className="card-eyebrow">{card.eyebrow}</p>
      <h3 className="card-headline">{card.headline}</h3>
      <p className="card-outcome">{card.outcome}</p>
      <p className="card-price">{card.price}</p>
      <p className="card-guarantee">{card.guarantee}</p>
      <a href="#contact" className="card-cta">
        {card.cta} <ArrowRight size={14} />
      </a>
    </motion.div>
  )
}

export default function ServicesSection() {
  const { t } = useI18n()

  const cards = CARD_META.map((meta, i) => ({
    ...meta,
    ...t.services.cards[i],
  }))

  return (
    <section className="services-section" id="services">
      <RippleGrid
        gridColor="#B388FF"
        rippleIntensity={0.04}
        gridSize={8}
        gridThickness={18}
        fadeDistance={1.5}
        vignetteStrength={2.5}
        glowIntensity={0.08}
        opacity={0.35}
        mouseInteraction={true}
        mouseInteractionRadius={1.2}
      />
      <div className="section-container">
        <div className="services-header">
          <p className="section-eyebrow">{t.services.eyebrow}</p>
          <h2 className="section-h2">{t.services.headline}</h2>
        </div>
        <div className="services-grid">
          {cards.map((card, i) => (
            <ServiceCard key={card.id} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
