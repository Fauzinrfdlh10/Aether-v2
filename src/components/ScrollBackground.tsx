import { useEffect, useRef } from 'react'

/** Jumlah file di public/frames (frame_0001.webp ... frame_0121.webp). */
const TOTAL_FRAMES = 121

const frameSrc = (index: number) =>
  `/frames/frame_${String(index + 1).padStart(4, '0')}.webp?v=2`

/** Lapis ringan: semua frame di-decode kecil, selalu ada di memori. */
const LIGHT_WIDTH_DESKTOP = 640
const LIGHT_WIDTH_TOUCH = 480
const LIGHT_CONCURRENCY_DESKTOP = 3
const LIGHT_CONCURRENCY_TOUCH = 2

/** Lapis tajam: frame resolusi asli hanya di sekitar posisi aktif. */
const SHARP_RADIUS = 5
const SHARP_KEEP_DESKTOP = 10
const SHARP_KEEP_TOUCH = 8
const SHARP_CONCURRENCY = 2

/** Gerak: menyusul penuh di bawah 0,4 detik tanpa melompat. */
const FOLLOW_TAU = 0.055
const MAX_FRAME_RATE = 340
const CALM_DELAY = 0.14
const CROSSFADE = 0.14
const FAST_GAP = 1.2
/** dt dibatasi agar frame yang tertahan tidak membuat pose meloncat jauh. */
const MAX_DT = 0.05

const clamp = (value: number, min: number, max: number) =>
  value < min ? min : value > max ? max : value

interface NetworkInformationLike {
  saveData?: boolean
  effectiveType?: string
}

/**
 * Latar pose mengikuti scroll dengan dua lapis frame:
 * 1. Lapis ringan: semua frame di-decode kecil dan tetap di memori. Dipakai saat
 *    scroll cepat supaya pose tidak pernah "bolong" walau scroll sangat cepat.
 * 2. Lapis tajam: frame resolusi asli di sekitar posisi aktif. Dipakai saat
 *    scroll melambat/berhenti, dipadukan crossfade singkat (tanpa kedip).
 *
 * Gerak memakai interpolasi berbasis delta time (sama di 60/90/120 Hz) dengan
 * batas kecepatan pose, dan menggambar maksimal sekali per requestAnimationFrame.
 * Decode frame tajam diprioritaskan searah scroll. Tidak ada pembacaan layout
 * maupun setState React di dalam loop.
 */
export default function ScrollBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const root = document.documentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const nav = navigator as Navigator & { connection?: NetworkInformationLike }
    const slowNetwork =
      nav.connection?.saveData === true ||
      /(^|-)[23]g$/.test(nav.connection?.effectiveType ?? '')
    const touch = coarsePointer || window.innerWidth < 768
    const maxDpr = touch ? 2 : 1.5
    const lightWidth = touch ? LIGHT_WIDTH_TOUCH : LIGHT_WIDTH_DESKTOP
    const lightConcurrency = touch ? LIGHT_CONCURRENCY_TOUCH : LIGHT_CONCURRENCY_DESKTOP
    const sharpKeep = touch ? SHARP_KEEP_TOUCH : SHARP_KEEP_DESKTOP

    // Hemat data: di jaringan lambat cukup tiap frame kedua.
    const frameStep = slowNetwork ? 2 : 1
    const available: number[] = []
    for (let i = 0; i < TOTAL_FRAMES; i += frameStep) available.push(i)
    if (available[available.length - 1] !== TOTAL_FRAMES - 1) available.push(TOTAL_FRAMES - 1)

    const snapToAvailable = (index: number) =>
      clamp(Math.round(index / frameStep) * frameStep, 0, TOTAL_FRAMES - 1)

    const light = new Map<number, ImageBitmap>()
    const sharp = new Map<number, ImageBitmap>()
    const blobs = new Map<number, Blob>()
    const lightQueue: number[] = []
    const sharpPending = new Set<number>()
    const abort = new AbortController()
    let disposed = false
    let lightActive = 0
    let fastScroll = false

    // ---------- Geometri (di-cache, tidak dibaca per frame) ----------
    let cssWidth = 0
    let cssHeight = 0
    let maxScroll = 0
    let scrollTop = 0
    let portrait = false

    const measure = () => {
      maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0)
      scrollTop = window.scrollY
    }

    const sizeCanvas = (force = false) => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (width <= 0 || height <= 0) return false
      if (!force && width === cssWidth && height === cssHeight) return false
      cssWidth = width
      cssHeight = height
      portrait = height > width
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      needsDraw = true
      return true
    }

    /**
     * Titik fokus horizontal. Di layar portrait, frame 16:9 terpotong di kiri
     * dan kanan. Frame awal wajahnya di tengah; mulai frame 56 kamera mendekat
     * dan tangan muncul di kiri, jadi fokus digeser perlahan ke kiri agar
     * wajah dan tangan sama-sama terlihat.
     */
    const focalX = (index: number) => {
      if (!portrait) return 0.5
      const shift = clamp((index - 55) / 40, 0, 1)
      return 0.5 - 0.08 * shift
    }

    const paint = (bitmap: ImageBitmap, index: number) => {
      const scale = Math.max(canvas.width / bitmap.width, canvas.height / bitmap.height)
      const w = bitmap.width * scale
      const h = bitmap.height * scale
      ctx.drawImage(bitmap, (canvas.width - w) * focalX(index), (canvas.height - h) / 2, w, h)
    }

    // ---------- Menggambar (maksimal sekali per rAF) ----------
    let needsDraw = true
    let drawnIndex = -1
    let sharpBlend = 0

    const nearest = (layer: Map<number, ImageBitmap>, index: number, radius: number) => {
      for (let distance = 0; distance <= radius; distance++) {
        const lower = index - distance
        const upper = index + distance
        const low = lower >= 0 ? layer.get(lower) : undefined
        if (low) return { bitmap: low, index: lower }
        const high = upper < TOTAL_FRAMES ? layer.get(upper) : undefined
        if (high) return { bitmap: high, index: upper }
      }
      return null
    }

    const draw = (index: number) => {
      const lightBitmap = light.get(index)
      const sharpBitmap = sharp.get(index)
      ctx.imageSmoothingEnabled = true

      if (lightBitmap && sharpBitmap) {
        if (sharpBlend < 1) {
          ctx.imageSmoothingQuality = 'low'
          paint(lightBitmap, index)
        }
        if (sharpBlend > 0) {
          ctx.imageSmoothingQuality = 'high'
          ctx.globalAlpha = sharpBlend
          paint(sharpBitmap, index)
          ctx.globalAlpha = 1
        }
        drawnIndex = index
        return
      }

      if (sharpBitmap) {
        ctx.imageSmoothingQuality = 'high'
        paint(sharpBitmap, index)
        drawnIndex = index
        return
      }

      if (lightBitmap) {
        ctx.imageSmoothingQuality = 'low'
        paint(lightBitmap, index)
        drawnIndex = index
        return
      }

      // Belum ada di posisi ini (awal muat): pakai frame terdekat yang siap dan
      // pilih lapis terdekat supaya pose tidak meloncat jauh.
      const lightFallback = nearest(light, index, 8)
      const sharpFallback = nearest(sharp, index, 4)
      const useLight =
        !sharpFallback ||
        (lightFallback !== null &&
          Math.abs(lightFallback.index - index) <= Math.abs(sharpFallback.index - index))
      const fallback = useLight ? (lightFallback ?? sharpFallback) : sharpFallback
      if (!fallback) return
      ctx.imageSmoothingQuality = useLight ? 'low' : 'high'
      paint(fallback.bitmap, fallback.index)
      drawnIndex = fallback.index
    }

    // ---------- Muat file frame: tiap ke-4 dulu, lalu sisanya ----------
    const loadOrder: number[] = []
    const queued = new Set<number>()
    for (const stride of [4, 2, 1]) {
      for (const index of available) {
        if (queued.has(index)) continue
        if (stride > 1 && index % stride !== 0) continue
        queued.add(index)
        loadOrder.push(index)
      }
    }

    const pumpLight = () => {
      // Saat scroll cepat cukup satu decode berjalan agar CPU tidak berebut.
      const limit = fastScroll ? 1 : lightConcurrency
      while (lightActive < limit && lightQueue.length > 0) {
        const index = lightQueue.shift() as number
        const blob = blobs.get(index)
        if (!blob || light.has(index)) continue
        lightActive += 1
        createImageBitmap(blob, { resizeWidth: lightWidth, resizeQuality: 'low' })
          .then((bitmap) => {
            if (disposed) {
              bitmap.close()
              return
            }
            light.set(index, bitmap)
            // Gambar ulang hanya bila frame ini yang sedang dipakai.
            if (index === lastIndex || drawnIndex < 0) needsDraw = true
          })
          .catch(() => {
            blobs.delete(index)
          })
          .finally(() => {
            lightActive -= 1
            pumpLight()
          })
      }
    }

    const loadBlob = async (index: number) => {
      if (blobs.has(index)) return
      try {
        const response = await fetch(frameSrc(index), { signal: abort.signal })
        if (!response.ok) return
        const blob = await response.blob()
        if (disposed) return
        blobs.set(index, blob)
        lightQueue.push(index)
        pumpLight()
      } catch {
        // Gagal diunduh: frame terdekat yang ada tetap dipakai.
      }
    }

    // ---------- Lapis tajam: decode diprioritaskan searah scroll ----------
    let planCenter = -999
    let planDirection = 0
    let plan: number[] = []

    /**
     * Urutan prioritas decode: paling dekat dulu, searah gerak didahulukan.
     * Dibangun ulang hanya saat posisi/arah berubah, jadi prioritas lama
     * otomatis batal ketika arah scroll berbalik.
     */
    const directionPlan = (center: number, direction: number) => {
      if (center === planCenter && direction === planDirection) return plan
      planCenter = center
      planDirection = direction
      const from = Math.max(0, center - SHARP_RADIUS)
      const to = Math.min(TOTAL_FRAMES - 1, center + SHARP_RADIUS)
      const list: number[] = []
      for (let index = from; index <= to; index++) list.push(index)
      const score = (index: number) => {
        const distance = Math.abs(index - center)
        const ahead = (index - center) * direction > 0
        return ahead ? distance : distance * 1.8 + 0.4
      }
      list.sort((a, b) => score(a) - score(b))
      return (plan = list)
    }

    const trimSharp = (center: number, direction: number) => {
      if (sharp.size <= sharpKeep) return
      const penalty = (index: number) => {
        const distance = Math.abs(index - center)
        return (index - center) * direction < 0 ? distance + 2 : distance
      }
      const sorted = [...sharp.keys()].sort((a, b) => penalty(b) - penalty(a))
      for (const index of sorted.slice(0, sharp.size - sharpKeep)) {
        sharp.get(index)?.close()
        sharp.delete(index)
      }
    }

    const pumpSharp = (center: number, direction: number) => {
      if (sharpPending.size >= SHARP_CONCURRENCY) return
      for (const index of directionPlan(center, direction)) {
        if (sharpPending.size >= SHARP_CONCURRENCY) return
        const blob = blobs.get(index)
        if (!blob || sharp.has(index) || sharpPending.has(index)) continue
        sharpPending.add(index)
        createImageBitmap(blob)
          .then((bitmap) => {
            if (disposed) {
              bitmap.close()
              return
            }
            sharp.set(index, bitmap)
            trimSharp(center, direction)
            if (index === lastIndex) needsDraw = true
          })
          .catch(() => {
            // Biarkan: lapis ringan tetap dipakai.
          })
          .finally(() => {
            sharpPending.delete(index)
          })
      }
    }

    // ---------- Loop animasi ----------
    let raf = 0
    let running = false
    let lastTime = 0
    let current = 0
    let desired = 0
    let lastDesired = 0
    let direction = 0
    let lastIndex = -1
    let calmTimer = 0

    const setFastScroll = (value: boolean) => {
      if (value === fastScroll) return
      fastScroll = value
      root.classList.toggle('is-fast-scroll', value)
    }

    const loop = (time: number) => {
      if (disposed || !running) return
      raf = requestAnimationFrame(loop)

      const dt = lastTime ? Math.min((time - lastTime) / 1000, MAX_DT) : 1 / 60
      lastTime = time

      desired = maxScroll > 0 ? (scrollTop / maxScroll) * (TOTAL_FRAMES - 1) : 0
      const movement = Math.abs(desired - lastDesired)
      lastDesired = desired

      const delta = desired - current
      if (Math.abs(delta) > 0.05) direction = delta > 0 ? 1 : -1

      // Interpolasi eksponensial berbasis waktu + batas kecepatan pose.
      const maxStep = MAX_FRAME_RATE * dt
      current += clamp(delta * (1 - Math.exp(-dt / FOLLOW_TAU)), -maxStep, maxStep)
      if (Math.abs(desired - current) < 0.02) current = desired

      const behind = Math.abs(desired - current)
      const fast = behind > FAST_GAP || movement > FAST_GAP
      calmTimer = fast ? CALM_DELAY : Math.max(0, calmTimer - dt)
      if (fast !== fastScroll) {
        setFastScroll(fast)
        // Scroll melambat: lanjutkan decode lapis ringan yang tadi ditahan.
        if (!fast) pumpLight()
      }

      const index = snapToAvailable(Math.round(current))
      if (index !== lastIndex) {
        lastIndex = index
        // Saat scroll cepat lapis ringan yang dipakai, jadi decode frame asli
        // hanya membebani CPU: tunggu sampai scroll tenang.
        if (calmTimer === 0) pumpSharp(index, direction)
      }

      const targetBlend = calmTimer === 0 && sharp.has(index) ? 1 : 0
      if (sharpBlend !== targetBlend) {
        const blendStep = dt / CROSSFADE
        sharpBlend =
          targetBlend > sharpBlend
            ? Math.min(1, sharpBlend + blendStep)
            : Math.max(0, sharpBlend - blendStep)
        needsDraw = true
      }

      if (index !== drawnIndex || needsDraw || canvas.width === 0) {
        needsDraw = false
        draw(index)
      }

      // Siapkan frame tajam untuk posisi baru tanpa menunggu tick berikutnya.
      if (calmTimer === 0 && sharpPending.size === 0 && !sharp.has(index)) {
        pumpSharp(index, direction)
      }
    }

    const startLoop = () => {
      if (running || disposed) return
      running = true
      lastTime = 0
      raf = requestAnimationFrame(loop)
    }

    const stopLoop = () => {
      running = false
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      setFastScroll(false)
    }

    const onScroll = () => {
      scrollTop = window.scrollY
    }

    const onResize = () => {
      measure()
      if (touch && canvas.clientWidth === cssWidth) return
      if (sizeCanvas()) needsDraw = true
    }

    const onVisibility = () => {
      if (document.hidden) stopLoop()
      else startLoop()
    }

    // ---------- Mulai ----------
    sizeCanvas(true)
    measure()
    current = desired = lastDesired = reduceMotion
      ? 0
      : maxScroll > 0
        ? (scrollTop / maxScroll) * (TOTAL_FRAMES - 1)
        : 0

    let resizeObserver: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        measure()
        needsDraw = true
      })
      resizeObserver.observe(document.body)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)

    const bootstrap = async () => {
      // Frame pertama lebih dulu supaya layar tidak kosong.
      await loadBlob(snapToAvailable(Math.round(current)))
      if (disposed) return

      if (reduceMotion) {
        draw(snapToAvailable(Math.round(current)))
        return
      }

      startLoop()

      // Unduh sisanya dengan urutan selang-seling (tiap ke-4, lalu sisanya),
      // supaya scroll cepat sejak awal sudah punya frame.
      let cursor = 0
      const concurrency = touch ? 3 : 4
      const worker = async () => {
        while (!disposed && cursor < loadOrder.length) {
          const index = loadOrder[cursor]
          cursor += 1
          await loadBlob(index)
        }
      }
      await Promise.all(Array.from({ length: concurrency }, worker))
    }
    void bootstrap()

    return () => {
      disposed = true
      stopLoop()
      resizeObserver?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      abort.abort()
      light.forEach((bitmap) => bitmap.close())
      sharp.forEach((bitmap) => bitmap.close())
      light.clear()
      sharp.clear()
      blobs.clear()
      root.classList.remove('is-fast-scroll')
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
