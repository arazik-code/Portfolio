'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const visible = useRef(false)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    const ring = ringRef.current!
    const dot = dotRef.current!

    document.body.style.cursor = 'none'

    function onMove(e: MouseEvent) {
      if (!visible.current) {
        gsap.set([ring, dot], { opacity: 1 })
        visible.current = true
      }
      gsap.set(dot, { x: e.clientX, y: e.clientY })
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.18, ease: 'power2.out' })
    }

    function onLeave() {
      gsap.to([ring, dot], { opacity: 0, duration: 0.2 })
      visible.current = false
    }

    function onEnter() {
      if (visible.current) {
        gsap.to([ring, dot], { opacity: 1, duration: 0.2 })
      }
    }

    window.addEventListener('mousemove', onMove)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
      document.body.style.cursor = ''
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" style={{ opacity: 0 }} aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" style={{ opacity: 0 }} aria-hidden="true" />
    </>
  )
}
