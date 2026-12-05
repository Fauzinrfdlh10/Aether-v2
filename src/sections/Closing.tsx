import { useEffect, useRef, useState } from 'react'
import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi'
import ActionButton from '../components/ActionButton'
import Footer from './Footer'
import { closing, contact } from '../data/content'
import { getLenis } from '../lib/scroll'

const marqueeRepeats = Array.from({ length: 4 })

export default function Closing() {
  const marqueeRef = useRef<HTMLDivElement>(null)
  const [marqueePaused, setMarqueePaused] = useState(false)

  const whatsapp = contact.links.find((link) => link.icon === 'whatsapp')?.href ?? ''

  // Marquee berhenti saat keluar layar agar tidak memakan CPU.
  useEffect(() => {
    const element = marqueeRef.current
    if (!element || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => setMarqueePaused(!entry.isIntersecting),
      { threshold: 0 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const backToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section
      id="closing"
      aria-labelledby="closing-title"
      className="closing relative flex min-h-[100svh] w-full flex-col overflow-hidden"
    >
      {/* Penggelap khusus HP/tablet: teks di sepertiga bawah, mata tetap terang. */}
      <div aria-hidden="true" className="closing-mobile-shade pointer-events-none absolute inset-x-0 bottom-0 lg:hidden" />
      {/* Sisi kanan desktop: teks nyaman dibaca tanpa menyentuh wajah/tangan. */}
      <div aria-hidden="true" className="closing-desktop-shade pointer-events-none absolute inset-y-0 right-0 hidden lg:block" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1180px] flex-1 items-end px-5 pt-24 sm:px-6 lg:items-center lg:pt-20">
        <div className="w-full lg:flex lg:justify-end">
          <div className="w-full max-w-[34rem] pb-5 lg:max-w-[clamp(280px,22vw,290px)] lg:pb-10">
            <p
              data-reveal
              className="font-script text-[1.35rem] leading-none text-accent-soft hero-shadow lg:text-[clamp(1.5rem,2vw,2rem)]"
            >
              {closing.thanks}
            </p>

            <h2
              id="closing-title"
              data-reveal
              className="mt-1 font-display text-[clamp(1.85rem,9vw,3.2rem)] leading-[0.88] tracking-tight uppercase hero-shadow lg:mt-2 lg:text-[clamp(2.6rem,4.5vw,4.6rem)]"
            >
              {closing.titleLines.map((line, index) => (
                <span key={line} className="block">
                  {line}
                  {index === closing.titleLines.length - 1 && (
                    <span aria-hidden="true" className="ml-2 text-accent">
                      ✦
                    </span>
                  )}
                </span>
              ))}
            </h2>

            <p
              data-reveal
              className="mt-3 max-w-[36ch] text-[11px] leading-relaxed text-white/80 hero-shadow lg:mt-5 lg:text-[13px]"
            >
              {closing.invite}
            </p>

            <div
              data-reveal
              className="closing-actions mt-4 grid grid-cols-2 gap-2 lg:mt-6 lg:flex lg:flex-col lg:items-stretch"
            >
              <ActionButton href={whatsapp} external emptyNote="WhatsApp belum diisi">
                {closing.primaryCta}
                <FiArrowUpRight aria-hidden="true" className="text-sm" />
              </ActionButton>
              <button type="button" onClick={backToTop} className="btn btn-muted">
                {closing.secondaryCta}
                <FiArrowUp aria-hidden="true" className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pita teks tipis di atas footer. */}
      <div className="relative z-10 mt-auto">
        <div
          ref={marqueeRef}
          aria-hidden="true"
          className="marquee overflow-hidden border-y border-line/70 py-2"
        >
          <div className={`marquee-track ${marqueePaused ? 'is-paused' : ''}`}>
            {[0, 1].map((group) => (
              <div key={group} className="flex shrink-0 items-center">
                {marqueeRepeats.map((_, index) => (
                  <span
                    key={index}
                    className="mx-5 text-[10px] font-semibold tracking-[0.24em] whitespace-nowrap text-white/30 uppercase"
                  >
                    {closing.marquee}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Footer di paling bawah section penutup. */}
        <Footer />
      </div>
    </section>
  )
}
