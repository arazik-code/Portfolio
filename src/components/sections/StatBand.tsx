'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const STATS = [
  { target: 95, suffix: '%', isRank: false, duration: 1.2, label: 'of AI pilots never reach production', source: 'MIT · Deloitte · Gartner', color: 'var(--coral)' },
  { target: 7,  suffix: '%', isRank: false, duration: 0.8, label: 'of turnover in EU AI Act fines · Aug 2 2026', source: 'artificialintelligenceact.eu', color: 'var(--gold)' },
  { target: 1,  suffix: '',  isRank: true,  duration: 0,   label: 'ransomware target — manufacturing, 4 years running', source: 'IBM X-Force · Rockwell', color: 'var(--cold)' },
]

function CountUp({ target, suffix, duration, isRank, color }: (typeof STATS)[0]) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = isRank ? '#1' : `${target}${suffix}`
      return
    }

    if (isRank) {
      gsap.fromTo(el, { opacity: 0, scale: 0.75 }, {
        opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.7)',
        scrollTrigger: { trigger: el, start: 'top 72%', once: true },
      })
      return
    }

    const obj = { val: 0 }
    ScrollTrigger.create({
      trigger: el, start: 'top 72%', once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target, duration, ease: 'power2.out',
          onUpdate() { if (el) el.textContent = `${Math.round(obj.val)}${suffix}` },
        })
      },
    })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return <span ref={ref}>{isRank ? '#1' : `0${suffix}`}</span>
}

export default function StatBand() {
  return (
    <section className="stat-band" id="stats">
      <div className="section-container">
        <div className="stat-grid">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat-item"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8%' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="stat-number" style={{ color: stat.color }}>
                <CountUp {...stat} />
              </div>
              <p className="stat-label">{stat.label}</p>
              <p className="stat-source">{stat.source}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
