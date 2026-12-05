import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

interface CountUpProps {
  /** Nilai akhir, mis. "2+" atau "10". Angka di depan akan dihitung naik. */
  value: string
}

/**
 * Angka statistik yang menghitung naik sekali.
 * Teks asli tetap tersedia untuk pembaca layar; gerak dimatikan saat
 * prefers-reduced-motion aktif.
 */
export default function CountUp({ value }: CountUpProps) {
  const numberRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const element = numberRef.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const match = value.match(/^(\d+)(.*)$/)
    if (!match) return

    const target = Number(match[1])
    const suffix = match[2]
    const counter = { value: 0 }
    element.textContent = `0${suffix}`

    const tween = gsap.to(counter, {
      value: target,
      delay: 0.75,
      duration: 0.6,
      ease: 'power2.out',
      onUpdate: () => {
        element.textContent = `${Math.round(counter.value)}${suffix}`
      },
      onComplete: () => {
        element.textContent = value
      },
    })

    return () => {
      tween.kill()
      element.textContent = value
    }
  }, [value])

  return (
    <span>
      <span ref={numberRef} data-count-number aria-hidden="true">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
