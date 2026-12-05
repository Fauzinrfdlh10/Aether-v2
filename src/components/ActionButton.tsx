import type { ReactNode } from 'react'

interface ActionButtonProps {
  /** Link tujuan. Kosong = tombol nonaktif dengan keterangan "belum diisi". */
  href?: string
  children: ReactNode
  variant?: 'solid' | 'ghost'
  /** Keterangan saat link kosong, mis. "CV belum tersedia". */
  emptyNote?: string
  /** Buka di tab baru untuk link http. */
  external?: boolean
}

export default function ActionButton({
  href = '',
  children,
  variant = 'solid',
  emptyNote = 'Belum diisi',
  external = false,
}: ActionButtonProps) {
  const classes = `btn ${variant === 'ghost' ? 'btn-muted' : ''}`

  if (!href) {
    return (
      <span
        className={`${classes} cursor-not-allowed border-line/60 text-muted/50 mouse:hover:bg-transparent`}
        aria-disabled="true"
        title={emptyNote}
      >
        {children}
      </span>
    )
  }

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={classes}
    >
      {children}
    </a>
  )
}
