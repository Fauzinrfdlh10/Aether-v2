import { useEffect, useRef } from 'react'

/** Jumlah file di public/frames (frame_0001.webp ... frame_0121.webp). */
const TOTAL_FILES = 121
/** Lebar asli frame WebP: kanvas tidak perlu lebih besar dari ini. */
const FRAME_WIDTH = 1280

const frameSrc = (index: number) => `/frames/frame_${String(index + 1).padStart(4, '0')}.webp`

interface NetworkInformationLike {
  saveData?: boolean
}

/**
 * Latar pose mengikuti scroll.
 * - Frame pertama dimuat & di-decode dulu, sisanya bertahap (konkurensi kecil).
 * - Satu loop requestAnimationFrame; gambar hanya saat frame berubah.
 * - Posisi frame dihaluskan (lerp); bila frame tujuan belum siap dipakai
 *   frame terdekat yang sudah siap (tidak berkedip).
 * - DPR maksimal 1.5; di HP/mode hemat data hanya tiap frame kedua.
 */
export default function ScrollBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.imageSmoothingQuality = 'low'

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const nav = navigator as Navigator & { connection?: NetworkInformationLike }
    const saveData = nav.connection?.saveData === true
    const lite = coarsePointer || window.innerWidth < 768 || saveData

    // Di HP / hemat data: lewati setiap frame kedua.
    const frameStep = lite && !reduceMotion ? 2 : 1
    const frameIndices: number[] = []
    for (let i = 0; i < TOTAL_FILES; i += frameStep) frameIndices.push(i)
    if (frameIndices[frameIndices.length - 1] !== TOTAL_FILES - 1) {
      frameIndices.push(TOTAL_FILES - 1)
    }

    const images = new Map<number, HTMLImageElement>()
    const ready = new Set<number>()
    let disposed = false

    let cssWidth = 0
    let cssHeight = 0
    let lastDrawn = -1
    let current = 0
    let target = 0
    let measuredMax = 0
    let initialized = false
    let raf = 0
    let running = false
    let lastScrollAt = 0
    let lastDrawAt = 0
    let lastScrollY = window.scrollY

    const measure = () => {
      measuredMax = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0)
    }

    const sizeCanvas = (force = false) => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (width <= 0 || height <= 0) return false
      if (!force && width === cssWidth && height === cssHeight) return false
      cssWidth = width
      cssHeight = height
      // DPR dibatasi 1.5 dan tidak melebihi resolusi frame asli (1280px):
      // cukup tajam, hemat piksel yang harus digambar tiap frame.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5, FRAME_WIDTH / width)
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      lastDrawn = -1
      return true
    }

    const drawFrame = (index: number) => {
      const img = images.get(index)
      if (!img || !img.naturalWidth) return
      const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight)
      const w = img.naturalWidth * scale
      const h = img.naturalHeight * scale
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
      lastDrawn = index
    }

    const nearestReady = (index: number) => {
      if (ready.has(index)) return index
      let best = -1
      let bestDistance = Number.POSITIVE_INFINITY
      ready.forEach((candidate) => {
        const distance = Math.abs(candidate - index)
        if (distance < bestDistance) {
          bestDistance = distance
          best = candidate
        }
      })
      return best
    }

    const drawNearest = (index: number) => {
      const pick = nearestReady(index)
      if (pick < 0 || pick === lastDrawn) return
      drawFrame(pick)
    }

    const scrollProgress = () => {
      if (measuredMax <= 0) return 0
      return Math.min(Math.max(window.scrollY / measuredMax, 0), 1)
    }

    // Satu-satunya loop animasi.
    const loop = () => {
      if (disposed || !running) return
      raf = requestAnimationFrame(loop)
      const now = performance.now()
      // Tandai "sedang scroll" hanya bila posisi benar-benar berubah.
      const scrollY = window.scrollY
      if (Math.abs(scrollY - lastScrollY) > 0.5) {
        lastScrollY = scrollY
        lastScrollAt = now
      }
      target = scrollProgress() * (TOTAL_FILES - 1)
      if (!initialized) {
        initialized = true
        current = target
      } else {
        current += (target - current) * 0.22
        if (Math.abs(target - current) < 0.02) current = target
      }
      const index = Math.round(current)
      // Cukup ~30 gambar/detik: sumber video 24 fps, lebih dari itu mubazir.
      if (index !== lastDrawn && now - lastDrawAt >= 40) {
        lastDrawAt = now
        drawNearest(index)
      }
    }

    const startLoop = () => {
      if (running || disposed || reduceMotion) return
      running = true
      raf = requestAnimationFrame(loop)
    }

    const stopLoop = () => {
      running = false
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    const loadFrame = async (index: number) => {
      if (images.has(index)) return
      const img = new Image()
      img.decoding = 'async'
      img.fetchPriority = 'low'
      images.set(index, img)
      img.src = frameSrc(index)
      try {
        if (typeof img.decode === 'function') {
          await img.decode()
        } else {
          await new Promise<void>((resolve, reject) => {
            img.onload = () => resolve()
            img.onerror = () => reject(new Error('frame gagal dimuat'))
          })
        }
      } catch {
        images.delete(index)
        return
      }
      if (disposed || !img.naturalWidth) return
      ready.add(index)
      // Ganti segera bila frame ini lebih dekat ke posisi sekarang.
      drawNearest(Math.round(current))
    }

    const bootstrap = async () => {
      sizeCanvas(true)
      measure()
      await loadFrame(0)
      if (disposed) return
      current = scrollProgress() * (TOTAL_FILES - 1)
      target = current
      initialized = true
      drawNearest(0)

      // Gerak minimal: cukup frame pertama, tidak ada loop.
      if (reduceMotion) return
      startLoop()

      // Muat sisanya satu per satu saat browser idle agar decode tidak
      // berebut CPU dengan scroll.
      const rest = frameIndices.filter((index) => index !== 0)
      let cursor = 0
      const concurrency = lite ? 1 : 2
      const idle = () =>
        new Promise<void>((resolve) => {
          const ric = (
            window as Window & {
              requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number
            }
          ).requestIdleCallback
          if (ric) ric(() => resolve(), { timeout: 250 })
          else setTimeout(resolve, 32)
        })
      // Saat pengguna sedang scroll, decode ditunda agar tidak memotong frame.
      const waitForScrollIdle = async () => {
        while (!disposed && performance.now() - lastScrollAt < 160) {
          await new Promise<void>((resolve) => setTimeout(resolve, 60))
        }
      }
      const worker = async () => {
        while (!disposed && cursor < rest.length) {
          await waitForScrollIdle()
          if (disposed || cursor >= rest.length) return
          const next = rest[cursor]
          cursor += 1
          await loadFrame(next)
          await idle()
        }
      }
      await Promise.all(Array.from({ length: concurrency }, worker))
    }

    // Di HP, perubahan tinggi saja (address bar) diabaikan; lebar tetap
    // memicu resize (rotasi). Canvas memakai 100lvh sehingga stabil.
    const onResize = () => {
      lastScrollAt = performance.now()
      measure()
      if (lite && canvas.clientWidth === cssWidth) return
      if (sizeCanvas()) drawNearest(Math.round(current))
    }

    const onVisibility = () => {
      if (document.hidden) stopLoop()
      else startLoop()
    }

    let resizeObserver: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => measure())
      resizeObserver.observe(document.body)
    }

    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    void bootstrap()

    return () => {
      disposed = true
      stopLoop()
      resizeObserver?.disconnect()
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      images.clear()
      ready.clear()
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="bg-canvas fixed inset-0 -z-20 w-full"
      />
      <div aria-hidden="true" className="bg-vignette fixed inset-0 -z-10" />
    </>
  )
}
