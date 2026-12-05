import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getLenis } from '../lib/scroll'

gsap.registerPlugin(ScrollTrigger)

/**
 * Animasi masuk section (sekali per section):
 * - SectionTitle: kotak merah scale masuk, teks naik dari balik masker.
 * - Kartu/blok data-reveal: y 32 -> 0, opacity 0 -> 1, stagger 0.08.
 * - Ikon skill: stagger 0.03.
 * Di HP jarak gerak lebih kecil. Prefers-reduced-motion: semua langsung tampil.
 * Hero punya timeline sendiri di Hero.tsx agar tidak dobel.
 */
export function useScrollAnimations() {
  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]')

    if (reduce) {
      gsap.set(targets, { opacity: 1, y: 0, clearProps: 'transform' })
      gsap.set('[data-title-text]', { yPercent: 0, clearProps: 'transform' })
      gsap.set('[data-title-mark]', { scale: 1, opacity: 1, clearProps: 'transform,opacity' })
      gsap.set('[data-skill-item]', { opacity: 1, y: 0, clearProps: 'transform' })
      return
    }

    const mobile = window.innerWidth < 768
    const cardY = mobile ? 20 : 32
    const iconY = mobile ? 6 : 10
    const sections = gsap.utils.toArray<HTMLElement>('main > section')

    const scrollOnce = (section: HTMLElement) => ({
      trigger: section,
      start: 'top 82%',
      once: true,
    })

    sections.forEach((section) => {
      // Judul section.
      const titles = Array.from(
        section.querySelectorAll<HTMLElement>('[data-section-title]'),
      )
      titles.forEach((title) => {
        const mark = title.querySelector<HTMLElement>('[data-title-mark]')
        const text = title.querySelector<HTMLElement>('[data-title-text]')
        const aside = title.querySelector<HTMLElement>('[data-title-aside]')
        const timeline = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: scrollOnce(section),
        })

        if (mark) {
          timeline.fromTo(
            mark,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.35 },
            0,
          )
        }
        if (text) {
          timeline.fromTo(text, { yPercent: 110 }, { yPercent: 0, duration: 0.55 }, 0.04)
        }
        if (aside) {
          timeline.fromTo(aside, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.18)
        }
      })

      // Kartu dan blok konten.
      const elements = Array.from(section.querySelectorAll<HTMLElement>('[data-reveal]'))
      if (elements.length > 0) {
        gsap.fromTo(
          elements,
          { y: cardY, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform',
            scrollTrigger: scrollOnce(section),
          },
        )
      }

      // Ikon skill: stagger lebih rapat.
      const skillItems = Array.from(
        section.querySelectorAll<HTMLElement>('[data-skill-item]'),
      )
      if (skillItems.length > 0) {
        gsap.fromTo(
          skillItems,
          { y: iconY, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: 'power2.out',
            stagger: 0.03,
            clearProps: 'transform',
            scrollTrigger: scrollOnce(section),
          },
        )
      }
    })

    // Elemen di luar section (jika ada) tetap muncul.
    const outside = targets.filter((element) => !element.closest('main > section'))
    if (outside.length > 0) {
      gsap.fromTo(
        outside,
        { y: cardY, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.08,
          clearProps: 'transform',
        },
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
