'use client'

import { motion } from 'framer-motion'
import { site } from '@/lib/site'
import { Linkedin, Mail, MapPin, ArrowRight, ChevronUp, Diamond } from '@/components/icons/Icons'
import dynamic from 'next/dynamic'
import { useI18n } from '@/lib/i18n'

const GridDistortion = dynamic(() => import('@/components/backgrounds/GridDistortion'), { ssr: false })

const ease = [0.16, 1, 0.3, 1] as const

export default function Footer() {
  const { t } = useI18n()
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="site-footer" id="footer">
      <GridDistortion
        imageSrc="/footer-distortion.jpg"
        grid={12}
        mouse={0.12}
        strength={0.18}
        relaxation={0.92}
      />
      <div className="section-container footer-container">

        <motion.div
          className="footer-cta-band"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.7, ease }}
        >
          <div className="footer-cta-left">
            <p className="footer-cta-eyebrow">{t.footer.ctaEyebrow}</p>
            <h3 className="footer-cta-headline">{t.footer.ctaHeadline}</h3>
          </div>
          <a href={site.calendlyUrl} className="footer-cta-btn" target="_blank" rel="noopener noreferrer">
            {t.footer.ctaButton} <ArrowRight size={16} />
          </a>
        </motion.div>

        <div className="footer-main">
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
          >
            <div className="footer-logo">
              <Diamond size={18} />
              <span className="footer-logo-text">AEGIX</span>
            </div>
            <p className="footer-tagline-fr">{t.footer.taglineFr}</p>
            <p className="footer-tagline-en">{t.footer.taglineEn}</p>

            <div className="footer-contact-list">
              <a href={`mailto:${site.email}`} className="footer-contact-item">
                <Mail size={14} />
                <span>{site.email}</span>
              </a>
              <a href={site.linkedinUrl} className="footer-contact-item" target="_blank" rel="noopener noreferrer">
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
              <div className="footer-contact-item">
                <MapPin size={14} />
                <span>Meknès, Morocco · CET</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="footer-link-group"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05, ease }}
          >
            <h4 className="footer-col-title">{t.footer.contactTitle}</h4>
            <ul className="footer-col-links">
              {t.footer.services.map(link => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="footer-link-group"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
          >
            <h4 className="footer-col-title">{t.footer.statusTitle === 'Status' ? 'Company' : 'Entreprise'}</h4>
            <ul className="footer-col-links">
              {t.footer.company.map(link => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="footer-link-group footer-status-col"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
          >
            <h4 className="footer-col-title">{t.footer.statusTitle}</h4>
            <div className="footer-status">
              <span className="footer-status-dot" />
              <span className="footer-status-text">{t.footer.statusText}</span>
            </div>
            <p className="footer-status-note">{t.footer.statusNote}</p>
          </motion.div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <p className="footer-legal">{t.footer.legal}</p>
            <span className="footer-sep">·</span>
            <a href="#" className="footer-legal-link">{t.footer.privacy}</a>
            <span className="footer-sep">·</span>
            <a href="#" className="footer-legal-link">{t.footer.terms}</a>
          </div>
          <div className="footer-bottom-right">
            <span className="footer-built">{t.footer.built}</span>
            <button className="footer-back-top" onClick={scrollToTop} aria-label="Back to top">
              <ChevronUp size={16} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}
