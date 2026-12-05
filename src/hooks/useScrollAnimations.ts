import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getLenis } from '../lib/scroll'

gsap.registerPlugin(ScrollTrigger)

/**
 * Animasi kartu muncul saat masuk layar:
 * y 40 -> 0, opacity 0 -> 1, stagger 0.08 (docs/06-ANIMASI.md).
 * Semua elemen bertanda data-reveal ikut. Prefers-reduced-motion dimatikan.
 */
export function useScrollAnimations() {
  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]')

    if (reduce) {
      gsap.set(targets, { opacity: 1, y: 0, clearProps: 'transform' })
      return
    }

    const sections = gsap.utils.toArray<HTMLElement>('main > section, main > footer')

    sections.forEach((section) => {
      const elements = Array.from(section.querySelectorAll<HTMLElement>('[data-reveal]'))
      if (elements.length === 0) return

      gsap.fromTo(
        elements,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          stagger: 0.08,
          // Lepas transform inline agar hover kartu (translateY -6px) bekerja.
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        },
      )
    })

    // Elemen di luar section (jika ada) tetap muncul.
    const outside = targets.filter((el) => !el.closest('main > section, main > footer'))
    if (outside.length > 0) {
      gsap.fromTo(
        outside,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.08, clearProps: 'transform' },
      )
    }

    // Sinkronkan ScrollTrigger dengan scroll halus Lenis.
    const lenis = getLenis()
    if (lenis) lenis.on('scroll', ScrollTrigger.update)

    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)

    return () => {
      window.removeEventListener('load', onLoad)
      if (lenis) lenis.off('scroll', ScrollTrigger.update)
    }
  }, [])
}
