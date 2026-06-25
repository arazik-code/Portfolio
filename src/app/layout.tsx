import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import { LenisProvider } from '@/lib/lenis'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { I18nProvider } from '@/lib/i18n'
import { site } from '@/lib/site'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
  display: 'swap',
})

const description =
  'AI automation and security engineering for francophone Europe. Most AI pilots fail not because the tech is wrong — but because nobody ships them safely. AEGIX does both.'

export const viewport: Viewport = {
  themeColor: '#0D0A1A',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'AEGIX — Safe AI. Shipped AI.',
    template: '%s · AEGIX',
  },
  description,
  applicationName: 'AEGIX',
  keywords: [
    'AI automation',
    'AI security',
    'EU AI Act',
    'intrusion detection',
    'machine learning',
    'compliance',
    'francophone Europe',
    'AI consulting',
  ],
  authors: [{ name: 'Aymane Razik' }],
  creator: 'Aymane Razik',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    alternateLocale: ['en_US'],
    url: site.url,
    siteName: 'AEGIX',
    title: 'AEGIX — Safe AI. Shipped AI.',
    description,
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'AEGIX — Safe AI. Shipped AI.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AEGIX — Safe AI. Shipped AI.',
    description,
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: ['/favicon.svg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <I18nProvider>
          <LenisProvider>
            <CustomCursor />
            {children}
          </LenisProvider>
        </I18nProvider>
      </body>
    </html>
  )
}
