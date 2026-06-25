'use client'

import { useState } from 'react'
import Image from 'next/image'
import { site } from '@/lib/site'

/**
 * Founder photo with a graceful fallback.
 * Drop a square-ish headshot (~800×800) at /public/founder.jpg to fill the frame.
 * Until then, a tasteful branded placeholder is shown — never the old initials box.
 */
export default function FounderPhoto() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="founder-photo-placeholder" aria-hidden="true">
        <div className="founder-photo-mono" />
        <span className="founder-photo-hint">drop /public/founder.jpg</span>
      </div>
    )
  }

  return (
    <Image
      src={site.assets.founderPhoto}
      alt="Aymane Razik — AI & Security Engineer"
      fill
      sizes="280px"
      className="founder-photo-img"
      onError={() => setFailed(true)}
      priority
    />
  )
}
