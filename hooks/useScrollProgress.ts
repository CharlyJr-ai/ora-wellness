'use client'

import { useState, useEffect } from 'react'

interface ScrollProgressResult {
  scrollY: number
  scrollPercent: number
  hasScrolled: boolean
  isPastThreshold: (threshold: number) => boolean
  direction: 'up' | 'down' | null
}

export function useScrollProgress(threshold: number = 80): ScrollProgressResult {
  const [scrollY, setScrollY] = useState(0)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [direction, setDirection] = useState<'up' | 'down' | null>(null)
  const [scrollPercent, setScrollPercent] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const percent = docHeight > 0 ? (currentScrollY / docHeight) * 100 : 0

      setScrollY(currentScrollY)
      setScrollPercent(Math.round(percent))

      if (currentScrollY > lastScrollY) {
        setDirection('down')
      } else if (currentScrollY < lastScrollY) {
        setDirection('up')
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return {
    scrollY,
    scrollPercent,
    hasScrolled: scrollY > threshold,
    isPastThreshold: (t: number) => scrollY > t,
    direction,
  }
}
