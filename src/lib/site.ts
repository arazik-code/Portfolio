/**
 * AEGIX site configuration.
 * Edit these values — they're referenced across the site.
 * Drop-in files go in /public (see README comments below).
 */

export const site = {
  name: 'AEGIX',
  tagline: 'Safe AI. Shipped AI.',

  // ── Contact ──────────────────────────────────────────────
  email: 'razikaymane8@gmail.com',
  calendlyUrl: 'https://cal.com/razik-aymane/safe-ai-shipped-ai-auditing',

  // Paste your real LinkedIn profile URL here.
  linkedinUrl: 'https://www.linkedin.com/in/razik-aymane/',

  // ── Drop-in asset paths (add the files to /public) ───────
  // founder.png     -> square-ish headshot, ~800×800
  // screenshots/    -> replace the .svg placeholders with real PNGs if you like
  assets: {
    founderPhoto: '/founder.png',
    // Drop-in: replace .svg placeholders with real .png screenshots when ready.
    screenshots: {
      automate: '/screenshots/automate.svg',
      secure: '/screenshots/secure.svg',
      comply: '/screenshots/comply.svg',
    },
  },

  // Used for OG/meta and absolute links if you set a domain.
  url: 'https://aegix.io',
  locale: 'fr_FR',
} as const

export type Site = typeof site
