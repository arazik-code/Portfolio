'use client'

import { motion } from 'framer-motion'
import { MagneticButton } from '@/components/ui/MagneticButton'

const PILLARS = [
  { icon: '◈', text: 'Free pilot / scorecard before any invoice' },
  { icon: '◈', text: 'Plain-language report in French' },
  { icon: '◈', text: 'Cancel at assessment stage, no questions' },
]

export default function GuaranteeBand() {
  return (
    <section className="guarantee-band" id="proof">
      <div className="section-container">
        <motion.div
          className="guarantee-inner"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-eyebrow teal">Proof-First Guarantee</p>
          <h2 className="section-h2">You see the results before you commit.</h2>

          <p className="guarantee-body">
            Every engagement starts with a diagnostic. You see the gap, the fix, and the expected
            outcome before writing a single euro. No black box. No lock-in. No commitment required.
          </p>

          <div className="guarantee-pillars">
            {PILLARS.map((p) => (
              <div key={p.text} className="pillar">
                <span className="pillar-icon">{p.icon}</span>
                <p className="pillar-text">{p.text}</p>
              </div>
            ))}
          </div>

          <MagneticButton href="#contact" variant="primary">
            Book your free diagnostic →
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
