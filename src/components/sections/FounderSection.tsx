'use client'

import { motion } from 'framer-motion'

const CHIPS = [
  { label: 'Full-stack', highlight: false },
  { label: 'ML / IDS', highlight: false },
  { label: 'EU AI Act', highlight: true },
  { label: 'FR / AR / EN', highlight: false },
]

export default function FounderSection() {
  return (
    <section className="founder-section" id="founder">
      <div className="section-container">
        <motion.div
          className="founder-grid"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="founder-photo-wrap">
            <div className="founder-photo-placeholder" aria-hidden="true">AR</div>
          </div>

          <div className="founder-bio-col">
            <p className="section-eyebrow">Founder</p>
            <h2 className="founder-name">Aymane Razik</h2>
            <p className="founder-title">AI &amp; Security Engineer</p>

            <p className="founder-bio">
              I&apos;ve spent years where machine learning meets intrusion detection —
              the exact intersection where AI projects either ship or get abandoned.
              Most people do one. I do both.
              Based in Meknès. Serving francophone Europe.
            </p>

            <div className="founder-chips">
              {CHIPS.map((chip, i) => (
                <motion.span
                  key={chip.label}
                  className={`chip${chip.highlight ? ' highlight' : ''}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  {chip.label}
                </motion.span>
              ))}
            </div>

            <p className="founder-location">
              Meknès, Morocco · CET timezone · Available for francophone EU clients
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
