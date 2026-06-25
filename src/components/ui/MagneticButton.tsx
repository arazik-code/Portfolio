'use client'

import { ReactNode } from 'react'
import { useMagnet } from '@/hooks/useMagnet'
import clsx from 'clsx'

interface Props {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'ghost'
}

export function MagneticButton({ children, className, onClick, href, variant = 'primary' }: Props) {
  const ref = useMagnet<HTMLDivElement>()

  const inner = href ? (
    <a href={href} className={clsx(variant === 'primary' ? 'cta-primary' : 'cta-ghost', className)}>
      {children}
    </a>
  ) : (
    <button
      type="button"
      className={clsx(variant === 'primary' ? 'cta-primary' : 'cta-ghost', className)}
      onClick={onClick}
    >
      {children}
    </button>
  )

  return (
    <div ref={ref} className="inline-block" style={{ willChange: 'transform' }}>
      {inner}
    </div>
  )
}
