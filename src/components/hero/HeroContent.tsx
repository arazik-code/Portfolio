'use client'

import { motion } from 'framer-motion'
import { MagneticButton } from '@/components/ui/MagneticButton'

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
  return (
    <motion.div
      className="hero-content"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.p variants={item} className="eyebrow">
        ◉ AI &amp; Security Engineer · CET · FR / AR / EN
      </motion.p>

      <motion.h1 variants={item} className="hero-h1">
        Safe AI.<br />
        <span className="teal">Shipped AI.</span>
      </motion.h1>

      <motion.p variants={item} className="hero-sub">
        Most AI pilots fail not because the tech is wrong — but because nobody ships them safely.
        AEGIX does both.
      </motion.p>

      <motion.div variants={item} className="hero-ctas">
        <MagneticButton href="#contact" variant="primary">
          Réserver un diagnostic →
        </MagneticButton>
        <MagneticButton href="#services" variant="ghost">
          Voir les services ↓
        </MagneticButton>
      </motion.div>

      <motion.p variants={item} className="trust-strip">
        FR / EN · CET · Security-first · Meknès → Europe francophone
      </motion.p>
    </motion.div>
  )
}
