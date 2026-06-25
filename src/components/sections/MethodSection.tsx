'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { useI18n } from '@/lib/i18n'

const Strands = dynamic(() => import('@/components/hero/Strands'), { ssr: false })

export default function MethodSection() {
  const { t } = useI18n()
  const STEP_COLORS = ['teal', 'cold', 'gold']
  const STEPS = t.method.steps.map((step, i) => ({ ...step, labelColor: STEP_COLORS[i] }))
  return (
    <section className="method-section" id="method">
      <div className="method-strands-bg" aria-hidden="true">
        <Strands
          colors={['#B388FF', '#7C8CFF', '#FFD54F']}
          count={4}
          speed={0.35}
          amplitude={0.8}
          waviness={1.2}
          thickness={0.6}
          glow={2}
          taper={3.5}
          spread={1.2}
          intensity={0.35}
          saturation={1.2}
          opacity={0.5}
          scale={1.3}
        />
      </div>
      <div className="section-container method-content">
        <motion.div
          className="method-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-eyebrow">{t.method.eyebrow}</p>
          <h2 className="section-h2">{t.method.headline}</h2>
          <p className="section-sub">{t.method.sub}</p>
        </motion.div>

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
              <div className="step-head">
                <motion.div
                  className={`step-node step-node--${step.labelColor}`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="step-node-ring" />
                  <div className="step-node-dot" />
                </motion.div>
                {i < 2 && (
                  <motion.div
                    className={`step-connector step-connector--${step.labelColor}`}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '-10%' }}
                    transition={{ duration: 0.8, delay: 0.4 + i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </div>
              <p className="step-number">{step.num}</p>
              <p className={`step-label ${step.labelColor}`}>{step.label}</p>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-body">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
