import type { ReactNode } from 'react'

interface SectionProps {
  id?: string
  children: ReactNode
  className?: string
}

/** Pembungkus section: lebar 1100px, jarak antar section 120px. */
export default function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-[1100px] px-5 py-16 sm:px-6 md:py-[60px] ${className}`}
    >
      {children}
    </section>
  )
}
