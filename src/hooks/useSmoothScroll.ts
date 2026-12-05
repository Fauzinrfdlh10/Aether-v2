import { useEffect } from 'react'
import Lenis from 'lenis'
import { setLenis } from '../lib/scroll'

/**
 * Scroll halus dengan Lenis.
 * Dimatikan bila pengguna meminta gerak minimal (prefers-reduced-motion).
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Offset -84px: judul section tidak tertutup navbar kapsul.
    const lenis = new Lenis({ anchors: true })
    setLenis(lenis)

    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    })

    return () => {
      cancelAnimationFrame(id)
      setLenis(null)
      lenis.destroy()
    }
  }, [])
}
