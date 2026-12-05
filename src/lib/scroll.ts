import type Lenis from 'lenis'

/** Menyimpan instance Lenis agar GSAP ScrollTrigger bisa mengikuti scroll halus. */
let instance: Lenis | null = null

export function setLenis(lenis: Lenis | null) {
  instance = lenis
}

export function getLenis() {
  return instance
}
