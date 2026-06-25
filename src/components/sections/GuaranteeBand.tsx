'use client'

import { motion } from 'framer-motion'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { Check } from '@/components/icons/Icons'
import { useI18n } from '@/lib/i18n'

const PILLAR_ICONS = [Check, Check, Check]

export default function GuaranteeBand() {
  const { t } = useI18n()

  return (
    <section className="guarantee-band" id="guarantee">
      <div className="section-container">
        <motion.div
          className="guarantee-inner"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-eyebrow teal">{t.guarantee.eyebrow}</p>
          <h2 className="section-h2">{t.guarantee.headline}</h2>

          <p className="guarantee-body">{t.guarantee.body}</p>

          <div className="guarantee-pillars">
            {t.guarantee.pillars.map((p, i) => {
              const Icon = PILLAR_ICONS[i]
              return (
                <div key={i} className="pillar">
                  <span className="pillar-icon"><Icon size={18} /></span>
                  <p className="pillar-text">{p.text}</p>
                </div>
              )
            })}
          </div>

          <MagneticButton href="#contact" variant="primary">
            {t.cta.button}
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
