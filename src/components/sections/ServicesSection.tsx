'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

const CARDS = [
  {
    id: 'automate',
    accent: '#56A9FF',
    glow: 'rgba(86,169,255,0.12)',
    eyebrow: 'AUTOMATE',
    headline: 'Your paperwork. Done in minutes.',
    outcome: 'Intake, triage, first-report drafts — handled automatically. You review and sign. You never type them again.',
    price: 'From $2,500 setup · $1,500/mo',
    guarantee: 'Free pilot on 5 real files. If you don\'t save 10+ hrs/week — don\'t pay.',
    cta: 'Discuss →',
  },
  {
    id: 'secure',
    accent: '#FF6B6B',
    glow: 'rgba(255,107,107,0.12)',
    eyebrow: 'SECURE',
    headline: 'Stop being the #1 target.',
    outcome: 'Manufacturing is the #1 ransomware target — 4 years running. ML intrusion detection tuned to your OT/IT environment. Plain-language reports.',
    price: 'From $3,000 · exposure assessment',
    guarantee: 'One-week exposure assessment first. You see the gaps before you commit to anything.',
    cta: 'Discuss →',
  },
  {
    id: 'comply',
    accent: '#2EE6C5',
    glow: 'rgba(46,230,197,0.1)',
    eyebrow: 'COMPLY',
    headline: 'Sell to regulated buyers.',
    outcome: 'EU AI Act is live. Your AI feature is undocumented. Risk classification, technical files, transparency labels — the documentation that unlocks enterprise deals.',
    price: 'From EUR 1,500 audit · EUR 3–5K sprint',
    guarantee: 'Free Exposure Scorecard upfront. You see your compliance gap before paying anything.',
    cta: 'Discuss →',
  },
  {
    id: 'recover',
    accent: '#E4B53C',
    glow: 'rgba(228,181,60,0.1)',
    eyebrow: 'RECOVER',
    headline: 'Revenue hiding in your dead list.',
    outcome: 'You have leads who raised their hand and never bought. A proven reactivation engine finds that revenue in 14 days — from your own data.',
    price: '$1,500 setup + 15% recovered · or $3K flat',
    guarantee: 'Performance-based pricing available. You only pay on results.',
    cta: 'Discuss →',
  },
]

function ServiceCard({ card, index }: { card: typeof CARDS[0]; index: number }) {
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
      <p className="card-eyebrow">{card.eyebrow}</p>
      <h3 className="card-headline">{card.headline}</h3>
      <p className="card-outcome">{card.outcome}</p>
      <p className="card-price">{card.price}</p>
      <p className="card-guarantee">{card.guarantee}</p>
      <a href="#contact" className="card-cta">{card.cta}</a>
    </motion.div>
  )
}

export default function ServicesSection() {
  return (
    <section className="services-section" id="services">
      <div className="section-container">
        <div className="services-header">
          <p className="section-eyebrow">Services</p>
          <h2 className="section-h2">The four ways AEGIX helps you.</h2>
        </div>
        <div className="services-grid">
          {CARDS.map((card, i) => (
            <ServiceCard key={card.id} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
