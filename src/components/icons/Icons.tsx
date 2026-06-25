/**
 * Bespoke inline icon set for AEGIX.
 * No icon library — hand-crafted 1.5px-stroke line icons using currentColor.
 * Sized via the `size` prop (default 20). `className` is forwarded so accent
 * colors can be applied (e.g. style={{ color: accent }}).
 */
import { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function base({ size = 20, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    ...props,
  }
}

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function ArrowDown(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  )
}

/* ── Service icons ─────────────────────────────────────── */

export function Cpu(props: IconProps) {
  // AUTOMATE — automation / agent
  return (
    <svg {...base(props)}>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <rect x="10" y="10" width="4" height="4" rx="0.5" />
      <path d="M10 4v2M14 4v2M10 18v2M14 18v2M4 10h2M4 14h2M18 10h2M18 14h2" />
    </svg>
  )
}

export function Lock(props: IconProps) {
  // SECURE — security / intrusion detection
  return (
    <svg {...base(props)}>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      <circle cx="12" cy="15.5" r="1.2" />
      <path d="M12 16.7V18" />
    </svg>
  )
}

export function ShieldCheck(props: IconProps) {
  // COMPLY — EU AI Act / compliance / documentation
  return (
    <svg {...base(props)}>
      <path d="M12 3l7 2.5v5.5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V5.5L12 3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}

export function TrendingUp(props: IconProps) {
  // RECOVER — revenue recovery
  return (
    <svg {...base(props)}>
      <path d="M4 17l5-5 3 3 7-7" />
      <path d="M16 8h4v4" />
    </svg>
  )
}

/* ── Structural icons ──────────────────────────────────── */

export function Diamond(props: IconProps) {
  // Clean ◈ replacement for brand bullets / pillars
  return (
    <svg {...base(props)}>
      <path d="M12 3l9 9-9 9-9-9 9-9z" />
    </svg>
  )
}

export function Check(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  )
}

export function Menu(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function Close(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function ScrollCue(props: IconProps) {
  // Hero scroll indicator — a minimalist line with a dot
  return (
    <svg {...base(props)} viewBox="0 0 24 40" width={20} height={34}>
      <path d="M12 4v28" opacity="0.4" />
      <path d="M6 26l6 6 6-6" opacity="0.7" />
    </svg>
  )
}

/* ── Proof / screenshot framing ────────────────────────── */

export function BrowserDots(props: IconProps) {
  // Window-chrome dots for screenshot frames
  return (
    <svg {...base(props)} viewBox="0 0 40 8" strokeWidth={0}>
      <circle cx="4" cy="4" r="3" fill="currentColor" opacity="0.35" />
      <circle cx="14" cy="4" r="3" fill="currentColor" opacity="0.25" />
      <circle cx="24" cy="4" r="3" fill="currentColor" opacity="0.18" />
    </svg>
  )
}

/* ── Social / Footer icons ─────────────────────────────── */

export function Linkedin(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function Github(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}

export function Mail(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 7L2 7" />
    </svg>
  )
}

export function MapPin(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export function ExternalLink(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

export function ChevronUp(props: IconProps) {
  return (
    <svg {...base(props)}>
      <polyline points="18 15 12 9 6 15" />
    </svg>
  )
}

export function Globe(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}
