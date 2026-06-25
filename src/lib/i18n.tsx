'use client'

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import en from './translations/en'
import fr from './translations/fr'

export type Lang = 'en' | 'fr'
export type Translations = typeof en

const translations = { en, fr } as unknown as Record<Lang, Translations>

interface I18nContextValue {
  lang: Lang
  t: Translations
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const I18nContext = createContext<I18nContextValue | null>(null)

const EU_LOCALES = [
  'fr', 'fr-fr', 'fr-be', 'fr-ch', 'fr-lu', 'fr-mc',
  'de', 'de-de', 'de-at', 'de-ch',
  'it', 'it-it', 'es', 'es-es', 'pt', 'pt-pt',
  'nl', 'nl-nl', 'nl-be', 'pl', 'pl-pl',
  'sv', 'sv-se', 'da', 'da-dk', 'fi', 'fi-fi',
  'nb', 'nb-no', 'nn', 'nn-no', 'nb-NO', 'nn-NO',
]

function detectLang(): Lang {
  if (typeof window === 'undefined') return 'fr'

  const saved = localStorage.getItem('aegix-lang') as Lang | null
  if (saved === 'en' || saved === 'fr') return saved

  const nav = navigator.language?.toLowerCase() || ''
  const langs = navigator.languages?.map(l => l.toLowerCase()) || []
  const all = [nav, ...langs]

  if (all.some(l => l.startsWith('fr'))) return 'fr'
  if (all.some(l => EU_LOCALES.some(eu => l.startsWith(eu)))) return 'fr'

  return 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('fr')

  useEffect(() => {
    setLangState(detectLang())
  }, [])

  const setLang = useCallback((newLang: Lang) => {
    setLangState(newLang)
    localStorage.setItem('aegix-lang', newLang)
    document.documentElement.lang = newLang
  }, [])

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'fr' : 'en')
  }, [lang, setLang])

  const value: I18nContextValue = {
    lang,
    t: translations[lang],
    setLang,
    toggleLang,
  }

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
