interface SampleBadgeProps {
  className?: string
}

/** Label kecil untuk menandai data contoh. */
export default function SampleBadge({ className = '' }: SampleBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-dashed border-accent/60 bg-accent/10 px-1.5 py-0.5 text-[8px] font-bold tracking-[0.14em] text-accent uppercase ${className}`}
    >
      Contoh
    </span>
  )
}
