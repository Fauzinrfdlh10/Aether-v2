import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

/** Kartu kaca gelap transparan. */
export default function Card({ children, className = '' }: CardProps) {
  return (
    <article data-reveal className={`card ${className}`}>
      {children}
    </article>
  )
}
