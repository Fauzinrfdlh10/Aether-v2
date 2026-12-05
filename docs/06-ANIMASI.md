# 06 - Animasi

| Efek | Cara |
|---|---|
| Pose foto mengikuti scroll | Urutan frame digambar di canvas (kode di bawah) |
| Scroll halus | Lenis |
| Kartu muncul | GSAP: y 40 ke 0, opacity 0 ke 1, stagger 0.08 |
| Kartu ID berayun | CSS rotate -3deg ke 3deg, 4s, transform-origin atas |
| Teks melingkar | SVG textPath, berputar 12s linear |
| Menu aktif | ScrollTrigger / IntersectionObserver per section |
| Kursor | Titik merah 10px + lingkaran yang menyusul; mati di layar sentuh |
| Dock hover | scale 1.15, latar merah, tooltip |

## src/components/ScrollBackground.tsx
```tsx
import { useEffect, useRef } from 'react'

const TOTAL = 120 // samakan dengan jumlah file di public/frames
const src = (i: number) => `/frames/frame_${String(i + 1).padStart(4, '0')}.webp`

export default function ScrollBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let current = 0

    const draw = () => {
      const img = images[current]
      if (!img.complete || !img.naturalWidth) return
      const s = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight)
      const w = img.naturalWidth * s
      const h = img.naturalHeight * s
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
    }
    const images = Array.from({ length: TOTAL }, (_, i) => {
      const img = new Image()
      img.onload = () => { if (i === current) draw() }
      img.src = src(i)
      return img
    })
    const onScroll = () => {
      if (reduce) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
      const next = Math.round(p * (TOTAL - 1))
      if (next !== current) { current = next; requestAnimationFrame(draw) }
    }
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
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

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 -z-10 h-screen w-screen" />
}
```
Catatan: jangan beri warna latar pada pembungkus konten, agar canvas terlihat. Di HP, wajah tetap di tengah.

## src/hooks/useSmoothScroll.ts
```ts
import { useEffect } from 'react'
import Lenis from 'lenis'

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ anchors: true })
    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    })
    return () => { cancelAnimationFrame(id); lenis.destroy() }
  }, [])
}
```
