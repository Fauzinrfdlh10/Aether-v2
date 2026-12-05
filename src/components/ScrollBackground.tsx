import { useEffect, useRef } from 'react'

/**
 * Jumlah file di public/frames (frame_0001.webp ...).
 * 0 = belum ada frame; latar memakai hero.webp / gradien merah.
 * Frame dibuat dari pose.mp4 (lihat docs/07-ASET-FOTO-VIDEO.md).
 */
const TOTAL: number = 121

const src = (i: number) => `/frames/frame_${String(i + 1).padStart(4, '0')}.webp`

export default function ScrollBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (TOTAL === 0) return
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let current = 0

    const draw = () => {
      const img = images[current]
      if (!img || !img.complete || !img.naturalWidth) return
      // Cover: penuh layar, wajah tetap di tengah (HP maupun desktop)
      const s = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight)
      const w = img.naturalWidth * s
      const h = img.naturalHeight * s
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
    }

    const images = Array.from({ length: TOTAL }, (_, i) => {
      const img = new Image()
      img.onload = () => {
        if (i === current) draw()
      }
      img.onerror = () => {
        img.onerror = null
      }
      img.src = src(i)
      return img
    })

    const onScroll = () => {
      if (reduce) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
      const next = Math.round(p * (TOTAL - 1))
      if (next !== current) {
        current = next
        requestAnimationFrame(draw)
      }
    }

    const resize = () => {
      canvas.width = Math.round(window.innerWidth * dpr)
      canvas.height = Math.round(window.innerHeight * dpr)
      draw()
    }

    resize()
    onScroll()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Belum ada frame: pakai hero.webp bila ada, jika tidak gradien merah.
  if (TOTAL === 0) {
    return (
      <>
        <div
          aria-hidden="true"
          className="bg-fallback fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/images/hero.webp)' }}
        />
        <div aria-hidden="true" className="bg-vignette fixed inset-0 -z-10" />
      </>
    )
  }

  return (
    <>
      <canvas
        ref={ref}
        aria-hidden="true"
        className="fixed inset-0 -z-20 h-screen w-screen"
      />
      <div aria-hidden="true" className="bg-vignette fixed inset-0 -z-10" />
    </>
  )
}
