'use client'

import { motion } from 'framer-motion'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { ArrowRight, ArrowDown, ScrollCue } from '@/components/icons/Icons'
import TrueFocus from './TrueFocus'
import { useI18n } from '@/lib/i18n'

const ease = [0.16, 1, 0.3, 1] as const

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

export default function HeroContent() {
  const { t } = useI18n()

  return (
    <motion.div
      className="hero-content"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.p variants={item} className="eyebrow">
        ◉ {t.hero.eyebrow}
      </motion.p>

      <motion.div variants={item} className="hero-h1">
        <TrueFocus
          sentence={t.hero.h1.join('. ') + '.'}
          manualMode={false}
          blurAmount={6}
          borderColor="#B388FF"
          glowColor="rgba(179, 136, 255, 0.5)"
          animationDuration={0.6}
          pauseBetweenAnimations={1.5}
        />
      </motion.div>

      <motion.p variants={item} className="hero-sub">
        {t.hero.sub}
      </motion.p>

      <motion.div variants={item} className="hero-ctas">
        <MagneticButton href="#contact" variant="primary">
          {t.hero.ctaPrimary} <ArrowRight size={16} />
        </MagneticButton>
        <MagneticButton href="#services" variant="ghost">
          {t.hero.ctaSecondary} <ArrowDown size={16} />
        </MagneticButton>
      </motion.div>

      <motion.div variants={item} className="hero-trust">
        {t.hero.trust.map((item, i) => (
          <span key={i}>
            <span className="hero-trust-item">{item}</span>
            {i < t.hero.trust.length - 1 && <span className="hero-trust-sep" />}
          </span>
        ))}
        <span className="hero-trust-pill">
          <span className="hero-trust-dot" />
          {t.hero.trustPill}
        </span>
      </motion.div>

      <motion.div
        className="hero-scroll-cue"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <ScrollCue size={20} />
      </motion.div>
    </motion.div>
  )
}
