'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, Close, ArrowRight, Globe } from '@/components/icons/Icons'
import { useI18n } from '@/lib/i18n'

const ease = [0.16, 1, 0.3, 1] as const

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const { t, lang, toggleLang } = useI18n()

  const LINKS = t.nav.links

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

  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <>
      <motion.nav
        className={`nav${scrolled ? ' nav--scrolled' : ''}`}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease }}
      >
        <div className="nav-inner">
          <Link href="/" className="nav-brand" onClick={() => setMenuOpen(false)}>◈ AEGIX</Link>

          <ul className="nav-links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="nav-lang-toggle"
            onClick={toggleLang}
            aria-label={lang === 'en' ? 'Switch to French' : 'Switch to English'}
          >
            <Globe size={14} />
            <span>{lang === 'en' ? 'FR' : 'EN'}</span>
          </button>

          <a href="#contact" className="nav-cta">
            {t.nav.cta} <ArrowRight size={14} style={{ marginLeft: 4 }} />
          </a>

          <button
            type="button"
            className="nav-burger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <Close size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <div
          className="nav-progress"
          style={{ width: `${progress * 100}%` }}
          aria-hidden="true"
        />
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="nav-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav className="nav-mobile-inner">
              <ul className="nav-mobile-links">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.06 * i + 0.05, ease }}
                  >
                    <a href={l.href} onClick={() => setMenuOpen(false)}>
                      <span className="nav-mobile-index">0{i + 1}</span>
                      <span className="nav-mobile-label">{l.label}</span>
                      <ArrowRight size={18} className="nav-mobile-arrow" />
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.a
                href="#contact"
                className="nav-mobile-cta"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06 * LINKS.length + 0.1, ease }}
              >
                {t.nav.cta} <ArrowRight size={16} />
              </motion.a>

              <motion.button
                type="button"
                className="nav-mobile-lang"
                onClick={toggleLang}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06 * LINKS.length + 0.15, ease }}
              >
                <Globe size={16} />
                {lang === 'en' ? 'Passer en français' : 'Switch to English'}
              </motion.button>

              <motion.p
                className="nav-mobile-foot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.06 * LINKS.length + 0.2 }}
              >
                {t.nav.mobileFoot}
              </motion.p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
