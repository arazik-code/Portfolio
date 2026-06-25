'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { site } from '@/lib/site'
import { Check, ShieldCheck, Cpu, TrendingUp, Lock } from '@/components/icons/Icons'
import dynamic from 'next/dynamic'
import { useI18n } from '@/lib/i18n'

const RippleGrid = dynamic(() => import('@/components/backgrounds/RippleGrid'), { ssr: false })

const ease = [0.16, 1, 0.3, 1] as const

export default function ProofSection() {
  const { t } = useI18n()

  const METRICS = t.proof.metrics

  const CASES_META = [
    { Icon: Cpu, accent: '#7C8CFF', screenshot: site.assets.screenshots.automate },
    { Icon: Lock, accent: '#FF6B9D', screenshot: site.assets.screenshots.secure },
    { Icon: ShieldCheck, accent: '#B388FF', screenshot: site.assets.screenshots.comply },
  ]
  const CASES = CASES_META.map((meta, i) => ({ ...meta, ...t.proof.cases[i] }))

  const TESTIMONIALS_META = [
    { accent: '#7C8CFF' },
    { accent: '#FF6B9D' },
  ]
  const TESTIMONIALS = TESTIMONIALS_META.map((meta, i) => ({ ...meta, ...t.proof.testimonials[i] }))

  const TRUST_ICONS = [ShieldCheck, Lock, Cpu, TrendingUp]
  return (
    <section className="proof-section" id="proof">
      <RippleGrid
        gridColor="#7C8CFF"
        rippleIntensity={0.03}
        gridSize={12}
        gridThickness={20}
        fadeDistance={1.8}
        vignetteStrength={3.0}
        glowIntensity={0.06}
        opacity={0.25}
        mouseInteraction={true}
        mouseInteractionRadius={1.0}
      />
      <div className="section-container">

        <motion.div
          className="proof-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="section-eyebrow teal">{t.proof.eyebrow}</p>
          <h2 className="section-h2">{t.proof.headline}</h2>
          <p className="section-sub">{t.proof.sub}</p>
        </motion.div>

        <motion.div
          className="proof-metrics"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
        >
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              className="proof-metric"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.08, ease }}
            >
              <span className="proof-metric-value">
                {m.value}<span className="proof-metric-suffix">{m.suffix}</span>
              </span>
              <span className="proof-metric-label">{m.label}</span>
            </motion.div>
          ))}
        </motion.div>

        <div className="proof-cases">
          {CASES.map((c, i) => (
            <motion.div
              key={c.service}
              className="proof-case"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-6%' }}
              transition={{ duration: 0.7, delay: i * 0.12, ease }}
            >
              <div className="proof-case-top">
                <div className="proof-case-meta">
                  <div className="proof-case-icon" style={{ color: c.accent }}>
                    <c.Icon size={18} />
                  </div>
                  <div>
                    <span className="proof-case-service" style={{ color: c.accent }}>{c.service}</span>
                    <span className="proof-case-client">{c.client}</span>
                  </div>
                </div>
                <div className="proof-case-frame">
                  <div className="proof-case-chrome">
                    <span className="proof-case-dot" style={{ background: c.accent }} />
                    <span className="proof-case-dot" style={{ background: c.accent, opacity: 0.5 }} />
                    <span className="proof-case-dot" style={{ background: c.accent, opacity: 0.25 }} />
                  </div>
                  <div className="proof-case-img-wrap">
                    <img
                      src={c.screenshot}
                      alt={`${c.service} screenshot`}
                      className="proof-case-img"
                    />
                  </div>
                </div>
              </div>

              <div className="proof-case-bottom">
                <div className="proof-case-step">
                  <span className="proof-case-step-label">Problem</span>
                  <p className="proof-case-step-text">{c.problem}</p>
                </div>
                <div className="proof-case-step">
                  <span className="proof-case-step-label">Solution</span>
                  <p className="proof-case-step-text">{c.solution}</p>
                </div>
                <div className="proof-case-step proof-case-step--result">
                  <span className="proof-case-step-label" style={{ color: c.accent }}>Result</span>
                  <p className="proof-case-step-text proof-case-result-text">
                    <Check size={14} /> {c.result}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="proof-testimonials"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.blockquote
              key={i}
              className="proof-quote"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease }}
            >
              <div className="proof-quote-bar" style={{ background: t.accent }} />
              <p className="proof-quote-text">&ldquo;{t.quote}&rdquo;</p>
              <footer className="proof-quote-footer">
                <span className="proof-quote-name">{t.name}</span>
                <span className="proof-quote-company">{t.company}</span>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>

        <motion.div
          className="proof-trust"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.6, delay: 0.2, ease }}
        >
          {t.proof.trust.map((text, i) => (
            <span key={i}>
              <div className="proof-trust-item">
                {React.createElement(TRUST_ICONS[i], { size: 16 })}
                <span>{text}</span>
              </div>
              {i < t.proof.trust.length - 1 && <span className="proof-trust-sep">·</span>}
            </span>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
