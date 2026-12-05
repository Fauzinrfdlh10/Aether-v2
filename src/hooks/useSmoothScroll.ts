import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { setLenis } from '../lib/scroll'

/**
 * Scroll halus dengan Lenis, disinkronkan ke GSAP ticker (satu loop).
 * Dimatikan di layar sentuh (pakai scroll bawaan) dan saat
 * prefers-reduced-motion aktif.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    if (reduce || touch) return

    const lenis = new Lenis({ anchors: true })
    setLenis(lenis)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)

    return () => {
      gsap.ticker.remove(tick)
      setLenis(null)
      lenis.destroy()
    }
  }, [])
}
