'use client'

import { site } from '@/lib/site'

const BOOKING_URL = site.calendlyUrl

export default function Calendly() {
  return (
    <div className="calendly-wrap">
      <iframe
        src={BOOKING_URL.replace('/safe-ai-shipped-ai-auditing', '/safe-ai-shipped-ai-auditing?embed=true&layout=month_view&theme=dark')}
        className="calendly-inline-widget"
        style={{ width: '100%', height: '100%', border: 'none', minHeight: '620px' }}
        title="Book a diagnostic"
        loading="lazy"
      />
      <noscript>
        <a
          href={BOOKING_URL}
          className="cta-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a 30-min call →
        </a>
      </noscript>
    </div>
  )
}
