'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const STEPS = [
  {
    num: '01',
    label: 'AUDIT',
    labelColor: 'teal',
    title: 'We map what\'s broken, exposed, or non-compliant.',
    body: 'You receive a clear report in French within the week — no jargon, no commitment required.',
  },
  {
    num: '02',
    label: 'BUILD / FIX',
    labelColor: 'cold',
    title: 'We deliver what\'s missing. In production.',
    body: 'The agent, the security layer, the documentation. Shipped code — not a PowerPoint deck.',
  },
  {
    num: '03',
    label: 'GOVERN',
    labelColor: 'gold',
    title: 'We install the guardrails that keep it working.',
    body: 'Monitoring, monthly reports, continuous compliance. Your AI stays safe and shipped — not just on launch day.',
  },
]

export default function MethodSection() {
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = lineRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.transform = 'scaleX(1)'
      return
    }
    gsap.fromTo(el,
      { scaleX: 0 },
      {
        scaleX: 1, duration: 0.8, ease: 'power2.inOut',
        scrollTrigger: { trigger: el, start: 'top 70%', once: true },
      }
    )
  }, [])

  return (
    <section className="method-section" id="method">
      <div className="section-container">
        <motion.div
          className="method-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-eyebrow">Method</p>
          <h2 className="section-h2">Three steps. One outcome.</h2>
          <p className="section-sub">From first conversation to governed production — in weeks, not quarters.</p>
        </motion.div>

        <div className="method-steps-wrap">
          <div ref={lineRef} className="method-connector" aria-hidden="true" />
          <div className="method-steps">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                className="method-step"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-6%' }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="step-number">{step.num}</p>
                <p className={`step-label ${step.labelColor}`}>{step.label}</p>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-body">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
