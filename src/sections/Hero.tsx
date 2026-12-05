import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { FiArrowUpRight, FiDownload, FiMapPin } from 'react-icons/fi'
import { profile } from '../data/content'
import ActionButton from '../components/ActionButton'
import CountUp from '../components/CountUp'
import IdCard from '../components/IdCard'

export default function Hero() {
  const [aboutOpen, setAboutOpen] = useState(false)
  const rootRef = useRef<HTMLElement>(null)

  // Intro hero sekali saat dibuka: total di bawah 1,5 detik.
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const mobile = window.innerWidth < 768
      const first = rootRef.current?.querySelector<HTMLElement>('[data-hero-first]')
      const lines = gsap.utils.toArray<HTMLElement>('[data-hero-line]', rootRef.current)
      const follow = gsap.utils
        .toArray<HTMLElement>('[data-hero-follow]', rootRef.current)
        .filter((element) => element.offsetParent !== null)

      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

      if (first) {
        timeline.from(
          first,
          { opacity: 0, y: -6, rotate: -7, duration: 0.4, clearProps: 'transform,opacity' },
          0,
        )
      }
      if (lines.length > 0) {
        timeline.from(
          lines,
          { yPercent: 110, duration: 0.55, stagger: 0.08, clearProps: 'transform' },
          0.08,
        )
      }
      if (follow.length > 0) {
        timeline.from(
          follow,
          {
            y: mobile ? 12 : 18,
            opacity: 0,
            duration: 0.42,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          0.36,
        )
      }
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      id="hero"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-24"
    >
      {/* Nama raksasa samar di belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[10%] flex justify-center overflow-hidden select-none"
      >
        <span className="font-display text-[26vw] leading-[0.72] whitespace-nowrap text-white/[0.04] uppercase">
          {profile.shortName}
        </span>
      </div>

      {/* Scrim kiri untuk HP: teks terbaca, sisi wajah kanan tetap terlihat. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full bg-[linear-gradient(90deg,rgb(18_2_3_/_0.82)_0%,rgb(18_2_3_/_0.55)_38%,transparent_72%)] lg:hidden"
      />

      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-6 px-5 sm:gap-8 sm:px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-4">
        {/* KIRI — nama dan ringkasan */}
        <div className="relative z-10 max-w-[420px]">
          <p
            data-hero-first
            className="font-script -rotate-2 text-xl leading-none text-white/85 hero-shadow sm:text-2xl"
          >
            {profile.heroFirstName}
          </p>

          <h1 className="mt-1 font-display text-[clamp(2.9rem,6.2vw,5.6rem)] leading-[0.86] tracking-tight uppercase hero-shadow">
            {profile.heroNameLines.map((line) => (
              <span key={line} className="block overflow-hidden">
                <span data-hero-line className="block">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div data-hero-follow className="mt-3 space-y-0.5">
            {profile.roles.map((role) => (
              <p
                key={role}
                className="text-[11px] font-semibold tracking-[0.2em] text-accent-soft uppercase hero-shadow sm:text-[12px]"
              >
                {role}
              </p>
            ))}
          </div>

          <p
            id="hero-about"
            data-hero-follow
            className={`hero-about mt-4 max-w-[86%] text-[12px] leading-relaxed text-white/80 hero-shadow sm:max-w-[44ch] sm:text-[13px] ${aboutOpen ? 'hero-about-open' : ''}`}
          >
            {profile.about}
          </p>

          <button
            type="button"
            data-hero-follow
            onClick={() => setAboutOpen((value) => !value)}
            aria-expanded={aboutOpen}
            aria-controls="hero-about"
            className="hero-about-toggle mt-1.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-accent-soft uppercase underline decoration-accent-soft/40 underline-offset-4"
          >
            {aboutOpen ? 'Tutup' : 'Baca selengkapnya'}
          </button>

          <div data-hero-follow className="mt-5 flex flex-wrap items-center gap-2.5">
            <ActionButton href="#contact">
              Get in touch
              <FiArrowUpRight aria-hidden="true" className="text-sm" />
            </ActionButton>
            <ActionButton
              href={profile.cvUrl}
              variant="ghost"
              emptyNote="CV belum tersedia — tambahkan public/cv.pdf"
            >
              <FiDownload aria-hidden="true" className="text-sm" />
              Download CV
            </ActionButton>
          </div>

          <p
            data-hero-follow
            className="hero-location mt-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-[rgb(12_2_3_/_0.35)] px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-white/70 uppercase backdrop-blur-sm"
          >
            <FiMapPin aria-hidden="true" className="text-accent" />
            {profile.location}
          </p>
        </div>

        {/* TENGAH — dibiarkan kosong agar wajah di latar terlihat */}
        <div aria-hidden="true" className="hidden lg:block" />

        {/* KANAN — kartu ID, kutipan, statistik */}
        <div className="relative z-10 flex flex-col gap-3.5">
          <div data-hero-follow className="hidden justify-center lg:flex">
            <IdCard />
          </div>

          <div
            data-hero-follow
            className="hidden rounded-[10px] border border-line bg-[rgb(18_4_5_/_0.5)] px-4 py-3 backdrop-blur-md md:block"
          >
            <p className="text-[12px] leading-relaxed text-white/85">
              &ldquo;{profile.shortQuote}&rdquo;
            </p>
          </div>

          <div className="flex items-end justify-between gap-3 lg:block">
            <div
              data-hero-follow
              className="grid flex-1 gap-2.5"
              style={{
                gridTemplateColumns: `repeat(${Math.max(profile.stats.length, 1)}, minmax(0, 1fr))`,
              }}
            >
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-[clamp(1.4rem,2.6vw,2.1rem)] leading-none text-accent hero-shadow">
                    <CountUp value={stat.value} />
                  </p>
                  <p className="mt-1 text-[10px] leading-tight font-semibold tracking-[0.12em] text-white/70 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div data-hero-follow className="shrink-0 lg:hidden">
              <IdCard compact />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
