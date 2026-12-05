import { useEffect, useRef } from 'react'

/** Jumlah file di public/frames (frame_0001.webp ... frame_0121.webp). */
const TOTAL_FILES = 121
/** Jumlah maksimum frame ter-decode di memori (1 frame 1280x720 sekitar 3,7 MB). */
const CACHE_LIMIT = 36
const CACHE_LIMIT_TOUCH = 28

const frameSrc = (index: number) =>
  `/frames/frame_${String(index + 1).padStart(4, '0')}.webp?v=2`

interface NetworkInformationLike {
  saveData?: boolean
  effectiveType?: string
}

/**
 * Latar pose mengikuti scroll.
 * - File frame diunduh bertahap sebagai blob (kecil di memori).
 * - Hanya frame di sekitar posisi aktif yang di-decode (ImageBitmap).
 * - Satu loop requestAnimationFrame dengan lerp; bila frame tujuan belum siap
 *   dipakai frame terdekat yang sudah siap (tidak berkedip).
 * - DPR maksimal 2 di layar sentuh, 1.5 di laptop.
 * - Hanya mode hemat data / 2g / 3g yang memuat tiap frame kedua.
 */
export default function ScrollBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const nav = navigator as Navigator & { connection?: NetworkInformationLike }
    const slow =
      nav.connection?.saveData === true ||
      /(^|-)[23]g$/.test(nav.connection?.effectiveType ?? '')
    const touch = coarsePointer || window.innerWidth < 768
    const maxDpr = touch ? 2 : 1.5
    const cacheLimit = touch ? CACHE_LIMIT_TOUCH : CACHE_LIMIT

    // Hemat data / jaringan lambat: lewati setiap frame kedua.
    const frameStep = slow ? 2 : 1
    const frameIndices: number[] = []
    for (let i = 0; i < TOTAL_FILES; i += frameStep) frameIndices.push(i)
    if (frameIndices[frameIndices.length - 1] !== TOTAL_FILES - 1) {
      frameIndices.push(TOTAL_FILES - 1)
    }

    const blobs = new Map<number, Blob>()
    const bitmaps = new Map<number, ImageBitmap>()
    const decoding = new Set<number>()
    const abort = new AbortController()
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
    let lastDrawAt = 0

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
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      lastDrawn = -1
      return true
    }

    /**
     * Titik fokus horizontal. Di layar portrait, frame 16:9 terpotong di kiri
     * dan kanan. Frame awal wajahnya di tengah; mulai frame 56 kamera mendekat
     * dan tangan muncul di kiri, jadi fokus digeser perlahan ke kiri agar
     * wajah dan tangan sama-sama terlihat.
     */
    const focalX = (index: number) => {
      const portrait = canvas.height > canvas.width
      if (!portrait) return 0.5
      const shift = Math.min(Math.max((index - 55) / 40, 0), 1)
      return 0.5 - 0.08 * shift
    }

    const drawFrame = (index: number) => {
      const img = bitmaps.get(index)
      if (!img) return
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height)
      const w = img.width * scale
      const h = img.height * scale
      // Mengubah ukuran canvas mereset pengaturan ini, jadi diset saat menggambar.
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(
        img,
        (canvas.width - w) * focalX(index),
        (canvas.height - h) / 2,
        w,
        h,
      )
      lastDrawn = index
    }

    const nearest = (keys: Iterable<number>, index: number) => {
      let best = -1
      let bestDistance = Number.POSITIVE_INFINITY
      for (const candidate of keys) {
        const distance = Math.abs(candidate - index)
        if (distance < bestDistance) {
          bestDistance = distance
          best = candidate
        }
      }
      return best
    }

    const drawNearest = (index: number) => {
      const pick = nearest(bitmaps.keys(), index)
      if (pick < 0 || pick === lastDrawn) return
      drawFrame(pick)
    }

    // Urutan prioritas yang pasti (jarak, lalu nomor frame) agar decode dan
    // pembuangan cache tidak saling membatalkan saat jaraknya seri.
    const byPriority = (center: number) => (a: number, b: number) =>
      Math.abs(a - center) - Math.abs(b - center) || a - b

    const trimCache = () => {
      if (bitmaps.size <= cacheLimit) return
      const sorted = [...bitmaps.keys()].sort(byPriority(Math.round(current)))
      for (const key of sorted.slice(cacheLimit)) {
        bitmaps.get(key)?.close()
        bitmaps.delete(key)
      }
    }

    // Decode frame di sekitar posisi aktif, paling dekat lebih dulu (maks. 3 sekaligus).
    const decodeAround = () => {
      const center = Math.round(current)
      const wanted = [...blobs.keys()]
        .sort(byPriority(center))
        .slice(0, cacheLimit)
      for (const index of wanted) {
        if (decoding.size >= 3) return
        const blob = blobs.get(index)
        if (!blob || bitmaps.has(index) || decoding.has(index)) continue
        decoding.add(index)
        createImageBitmap(blob)
          .then((bitmap) => {
            if (disposed) {
              bitmap.close()
              return
            }
            bitmaps.set(index, bitmap)
            decoding.delete(index)
            trimCache()
            drawNearest(Math.round(current))
            decodeAround()
          })
          .catch(() => {
            decoding.delete(index)
            blobs.delete(index)
          })
      }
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
      target = scrollProgress() * (TOTAL_FILES - 1)
      if (!initialized) {
        initialized = true
        current = target
      } else {
        current += (target - current) * 0.22
        if (Math.abs(target - current) < 0.02) current = target
      }
      const index = Math.round(current)
      decodeAround()
      // Cukup ~30 gambar/detik: sumber video 24 fps, lebih dari itu mubazir.
      if (index !== lastDrawn && now - lastDrawAt >= 32) {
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
      if (blobs.has(index)) return
      try {
        const response = await fetch(frameSrc(index), { signal: abort.signal })
        if (!response.ok) return
        const blob = await response.blob()
        if (disposed) return
        blobs.set(index, blob)
        decodeAround()
      } catch {
        // Gagal diunduh: frame terdekat yang ada akan dipakai.
      }
    }

    const bootstrap = async () => {
      sizeCanvas(true)
      measure()
      await loadFrame(0)
      if (disposed) return
      current = reduceMotion ? 0 : scrollProgress() * (TOTAL_FILES - 1)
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
      const concurrency = touch ? 3 : 4
      const worker = async () => {
        while (!disposed && cursor < rest.length) {
          const next = rest[cursor]
          cursor += 1
          await loadFrame(next)
        }
      }
      await Promise.all(Array.from({ length: concurrency }, worker))
    }

    // Di HP, perubahan tinggi saja (address bar) diabaikan; lebar tetap
    // memicu resize (rotasi). Canvas memakai 100lvh sehingga stabil.
    const onResize = () => {
      measure()
      if (touch && canvas.clientWidth === cssWidth) return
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
      abort.abort()
      bitmaps.forEach((bitmap) => bitmap.close())
      bitmaps.clear()
      blobs.clear()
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