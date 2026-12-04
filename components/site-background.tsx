'use client'

import { useEffect, useRef } from 'react'

export function SiteBackground() {
  const galaxyRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let pointerX = window.innerWidth / 2
    let pointerY = window.innerHeight / 2
    let animationFrame: number | null = null

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return

      pointerX = event.clientX
      pointerY = event.clientY

      if (animationFrame !== null) return
      animationFrame = window.requestAnimationFrame(() => {
        galaxyRef.current?.style.setProperty(
          'transform',
          `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`,
        )
        animationFrame = null
      })
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame)
      }
    }
  }, [])

  return (
    <div className="site-background" aria-hidden="true">
      <span className="background-glow background-glow-left" />
      <span className="background-glow background-glow-right" />
      <span className="background-grid" />
      <span className="background-stars" />
      <span ref={galaxyRef} className="background-galaxy" />
    </div>
  )
}
