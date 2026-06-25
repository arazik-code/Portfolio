'use client'

import { motion } from 'framer-motion'
import { site } from '@/lib/site'
import ProfileCard from './ProfileCard'
import { useI18n } from '@/lib/i18n'

const CHIPS_HIGHLIGHT = [false, false, true, false]

export default function FounderSection() {
  const { t, lang } = useI18n()
  const CHIPS = t.founder.chips.map((label, i) => ({ label, highlight: CHIPS_HIGHLIGHT[i] }))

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
          <ProfileCard
            avatarUrl={site.assets.founderPhoto}
            name={t.founder.name}
            title={t.founder.title}
            handle="aegix"
            status={lang === 'fr' ? 'Disponible' : 'Available'}
            contactText="Contact"
            showUserInfo={true}
            enableTilt={true}
            enableMobileTilt={false}
            behindGlowEnabled={true}
            behindGlowColor="rgba(179, 136, 255, 0.45)"
            behindGlowSize="60%"
            innerGradient="linear-gradient(145deg, rgba(96, 73, 110, 0.55) 0%, rgba(124, 140, 255, 0.27) 100%)"
            onContactClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
          />

          <div className="founder-bio-col">
            <p className="section-eyebrow">{t.founder.eyebrow}</p>
            <h2 className="founder-name">{t.founder.name}</h2>
            <p className="founder-title">{t.founder.title}</p>

            <p className="founder-bio">{t.founder.bio}</p>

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

            <p className="founder-location">{t.founder.location}</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
