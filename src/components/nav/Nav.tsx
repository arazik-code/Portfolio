'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function onScroll() {
      const scrollY = window.scrollY
      setScrolled(scrollY > 20)

      const docH = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docH > 0 ? scrollY / docH : 0)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      className={`nav${scrolled ? ' nav--scrolled' : ''}`}
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="nav-inner">
        <Link href="/" className="nav-brand">◈ AEGIX</Link>

        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#method">Method</a></li>
          <li><a href="#proof">Proof</a></li>
          <li><a href="#founder">About</a></li>
        </ul>

        <a href="#contact" className="nav-cta">
          Réserver un diagnostic →
        </a>
      </div>

      <div
        className="nav-progress"
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />
    </motion.nav>
  )
}
