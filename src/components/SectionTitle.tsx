import type { ReactNode } from 'react'

interface SectionTitleProps {
  children: ReactNode
  /** Elemen di kanan judul, mis. link "Explore all projects". */
  aside?: ReactNode
  className?: string
}

export default function SectionTitle({ children, aside, className = '' }: SectionTitleProps) {
  return (
    <div
      data-reveal
      className={`mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 md:mb-9 ${className}`}
    >
      <h2 className="flex items-center gap-2.5 text-xs font-bold tracking-[0.15em] text-white uppercase">
        <span aria-hidden="true" className="block h-1.5 w-1.5 shrink-0 bg-accent" />
        {children}
      </h2>
      {aside}
    </div>
  )
}
