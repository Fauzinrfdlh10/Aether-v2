import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import MediaFrame from './MediaFrame'

const circleText = `${profile.nickname} · ${profile.profession} · `

function CircularText() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="spinning h-full w-full"
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <path id="idcard-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
      </defs>
      <text
        fill="rgb(255 255 255 / 0.8)"
        fontSize="9"
        letterSpacing="1.4"
        style={{ fontFamily: 'var(--font-body)', textTransform: 'uppercase' }}
      >
        <textPath href="#idcard-circle" startOffset="0">
          {circleText}
          {circleText}
        </textPath>
      </text>
    </svg>
  )
}

/** Hentikan animasi CSS (ayunan, teks berputar) saat elemen di luar layar. */
function useInViewPause<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0,
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, inView }
}

/** Versi ringkas lama untuk tablet (768–1023px): pil mendatar tanpa tali. */
function CompactIdCard() {
  return (
    <div className="flex items-center gap-2 rounded-[10px] border border-white/15 bg-[rgb(16_3_4_/_0.78)] py-1.5 pr-3 pl-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.4)] backdrop-blur-md">
      <MediaFrame
        src="/images/idcard.webp"
        alt={`Foto ${profile.nickname}`}
        label="Foto kartu ID"
        className="aspect-[3/4] w-9 shrink-0"
      />

      <div className="min-w-0">
        <p className="text-[8px] font-semibold tracking-[0.16em] text-white/60 uppercase">
          Portfolio ID
        </p>
        <p className="mt-0.5 font-display text-[14px] leading-none tracking-wide uppercase">
          {profile.nickname}
        </p>
        <p className="mt-0.5 text-[9px] font-semibold tracking-[0.12em] text-accent-soft uppercase">
          {profile.profession}
        </p>
      </div>
    </div>
  )
}

/** Versi ringkas untuk HP: tali merah pendek + ayunan halus -3° s/d 3°. */
function HangIdCard() {
  const { ref, inView } = useInViewPause<HTMLDivElement>()

  return (
    <div ref={ref} className={`w-[134px] ${inView ? '' : 'anim-paused'}`}>
      <div className="swinging">
        {/* Tali merah pendek */}
        <div aria-hidden="true" className="relative mx-auto h-3.5 w-[3px] rounded-full">
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#7a0006] via-accent to-accent" />
          <div className="absolute inset-y-0 left-[1px] w-[1px] bg-white/25" />
        </div>

        {/* Klip kartu */}
        <div
          aria-hidden="true"
          className="relative z-10 mx-auto -mt-0.5 h-1.5 w-5 rounded-[2px] border border-white/25 bg-gradient-to-b from-[#3a0004] to-[#1a0001] shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
        />

        {/* Badan kartu */}
        <div className="relative z-10 mt-0.5 flex items-center gap-1.5 rounded-[8px] border border-white/15 bg-[rgb(16_3_4_/_0.8)] p-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.45)] backdrop-blur-md">
          <MediaFrame
            src="/images/idcard.webp"
            alt={`Foto ${profile.nickname}`}
            label="Foto kartu ID"
            className="aspect-[3/4] w-6 shrink-0"
          />

          <div className="min-w-0">
            <p className="text-[7px] font-semibold tracking-[0.14em] text-white/55 uppercase">
              Portfolio ID
            </p>
            <p className="mt-0.5 font-display text-[12px] leading-none tracking-wide uppercase">
              {profile.nickname}
            </p>
            <p className="mt-0.5 text-[7.5px] font-semibold tracking-[0.1em] text-accent-soft uppercase">
              {profile.profession}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function FullIdCard() {
  const { ref: rootRef, inView } = useInViewPause<HTMLDivElement>()

  return (
    <div ref={rootRef} className={`relative w-[186px] ${inView ? '' : 'anim-paused'}`}>
      {/* Kartu ID berayun dengan tali merah */}
      <div className="swinging relative">
        {/* Tali merah tebal */}
        <div aria-hidden="true" className="relative mx-auto h-[62px] w-[11px]">
          <div className="absolute inset-0 rounded-b-[3px] bg-gradient-to-b from-[#7a0006] via-accent to-accent" />
          <div className="absolute inset-y-0 left-[3px] w-[1px] bg-white/25" />
        </div>

        {/* Klip kartu */}
        <div
          aria-hidden="true"
          className="relative z-10 mx-auto -mt-1 h-3 w-8 rounded-[3px] border border-white/25 bg-gradient-to-b from-[#3a0004] to-[#1a0001] shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
        >
          <span className="absolute inset-x-1 top-1/2 h-[1px] -translate-y-1/2 bg-white/30" />
        </div>

        {/* Badan kartu */}
        <div className="relative z-10 mt-1 rounded-[10px] border border-white/15 bg-[rgb(16_3_4_/_0.78)] p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-md">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[8px] font-semibold tracking-[0.18em] text-white/60 uppercase">
              Portfolio ID
            </span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          </div>

          <MediaFrame
            src="/images/idcard.webp"
            alt={`Foto ${profile.nickname}`}
            label="Foto kartu ID"
            className="aspect-[3/4] w-full"
          />

          <p className="mt-2 font-display text-[16px] leading-none tracking-wide uppercase">
            {profile.nickname}
          </p>
          <p className="mt-0.5 text-[9px] font-semibold tracking-[0.14em] text-accent-soft uppercase">
            {profile.profession}
          </p>

          <div className="mt-2 flex items-end justify-between gap-2">
            <div aria-hidden="true" className="flex h-2.5 items-end gap-[2px]">
              {[3, 6, 2, 5, 3, 6, 2, 4, 6, 3, 5, 2].map((height, index) => (
                <span
                  key={index}
                  className="w-[1.5px] bg-white/35"
                  style={{ height: `${height * 1.8}px` }}
                />
              ))}
            </div>
            <span className="text-[8px] tracking-[0.12em] text-white/60 uppercase">
              ID · 2026
            </span>
          </div>
        </div>
      </div>

      {/* Teks melingkar kecil di kanan atas kartu (tidak menabrak) */}
      <div className="pointer-events-none absolute -top-3 -right-9 z-20 h-[84px] w-[84px]">
        <CircularText />
      </div>
    </div>
  )
}

interface IdCardProps {
  /** 'compact' = pil ringkas (tablet), 'hang' = kartu bergantung bertali (HP). */
  variant?: 'full' | 'compact' | 'hang'
}

export default function IdCard({ variant = 'full' }: IdCardProps) {
  if (variant === 'hang') return <HangIdCard />
  if (variant === 'compact') return <CompactIdCard />
  return <FullIdCard />
}
