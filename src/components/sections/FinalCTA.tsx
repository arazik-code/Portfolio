'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { site } from '@/lib/site'
import { useI18n } from '@/lib/i18n'

const Calendly = dynamic(() => import('@/components/ui/Calendly'), {
  ssr: false,
  loading: () => <div className="calendly-placeholder" />,
})

export default function FinalCTA() {
  const { t } = useI18n()

  return (
    <section className="cta-section" id="contact">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-eyebrow gold">{t.cta.eyebrow}</p>
          <h2 className="section-h2">{t.cta.headline}</h2>
          <p className="cta-body">{t.cta.body}</p>

          <MagneticButton href={site.calendlyUrl} variant="primary" className="cta-pulse-btn">
            {t.cta.button}
          </MagneticButton>

          <p className="cta-micro">{t.cta.micro}</p>
        </motion.div>

        <motion.div
          className="calendly-section"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-4%' }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <Calendly />
        </motion.div>

        <noscript>
          <a
            href={site.calendlyUrl}
            className="cta-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.cta.button}
          </a>
        </noscript>
      </div>
    </section>
  )
}
