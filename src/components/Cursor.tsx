import { useEffect, useRef } from 'react'

/**
 * Kursor khusus: titik merah 10px + lingkaran yang menyusul.
 * Tidak aktif di layar sentuh dan saat prefers-reduced-motion.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!finePointer) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    document.documentElement.classList.add('custom-cursor')

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let ringX = targetX
    let ringY = targetY
    let visible = false
    let frame = 0

    const onMove = (event: MouseEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      if (!visible) {
        visible = true
        dot.style.opacity = '1'
        ring.style.opacity = '1'
        ringX = targetX
        ringY = targetY
      }
      const interactive = (event.target as Element | null)?.closest(
        'a, button, [role="button"]',
      )
      ring.style.width = interactive ? '46px' : '30px'
      ring.style.height = interactive ? '46px' : '30px'
      ring.style.borderColor = interactive
        ? 'rgba(225,11,44,0.9)'
        : 'rgba(255,255,255,0.28)'
    }

    const onLeave = () => {
      visible = false
      dot.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const loop = () => {
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`
      if (!reduce) {
        ringX += (targetX - ringX) * 0.16
        ringY += (targetY - ringY) * 0.16
      } else {
        ringX = targetX
        ringY = targetY
      }
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      frame = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.documentElement.classList.remove('custom-cursor')
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-[30px] w-[30px] rounded-full border opacity-0 transition-[width,height,border-color] duration-200"
        style={{ borderColor: 'rgba(255,255,255,0.28)' }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2.5 w-2.5 rounded-full bg-accent opacity-0"
      />
    </div>
  )
}
