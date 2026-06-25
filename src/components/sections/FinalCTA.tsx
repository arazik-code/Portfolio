'use client'

import { motion } from 'framer-motion'
import { MagneticButton } from '@/components/ui/MagneticButton'

export default function FinalCTA() {
  return (
    <section className="cta-section" id="contact">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-eyebrow gold">Founding Clients · Q3 2026</p>
          <h2 className="section-h2">Taking 3 founding clients this quarter.</h2>
          <p className="cta-body">
            Founder pricing. Direct access. Your project shapes the roadmap.
            No agency overhead. No hidden handoffs. Just the engineer, doing the work.
          </p>

          <MagneticButton href="mailto:hello@aegix.io" variant="primary" className="cta-pulse-btn">
            Book your diagnostic →
          </MagneticButton>

          <p className="cta-micro">Free · No commitment · 30 min</p>
        </motion.div>
      </div>
    </section>
  )
}
