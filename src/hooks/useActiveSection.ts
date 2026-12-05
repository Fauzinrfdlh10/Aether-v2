import { useEffect, useState } from 'react'

/**
 * Mengembalikan id section yang sedang aktif.
 * Metode: section terakhir yang tepinya sudah melewati garis 40% layar.
 * Lebih stabil daripada IntersectionObserver untuk section yang pendek.
 */
export function useActiveSection(ids: string[]) {
  const key = ids.join(',')
  const [active, setActive] = useState('')

  useEffect(() => {
    const list = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (list.length === 0) return

    let frame = 0

    const compute = () => {
      frame = 0
      const line = window.innerHeight * 0.3
      let current = ''
      for (const el of list) {
        if (el.getBoundingClientRect().top <= line) current = el.id
      }
      setActive((prev) => (prev === current ? prev : current))
    }

    const schedule = () => {
      if (frame !== 0) return
      frame = requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame !== 0) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [key])

  return active
}
