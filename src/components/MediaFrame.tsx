import { useState } from 'react'
import { FiImage } from 'react-icons/fi'

interface MediaFrameProps {
  /** Path gambar, mis. "/images/projects/tokobunga.webp". Kosong = placeholder. */
  src?: string
  alt: string
  /** Teks di dalam kotak placeholder. */
  label?: string
  className?: string
  imgClassName?: string
}

/**
 * Bingkai gambar yang aman: bila file belum ada atau gagal dimuat,
 * tampil kotak placeholder (tidak pernah gambar rusak).
 */
export default function MediaFrame({
  src,
  alt,
  label = 'Gambar belum tersedia',
  className = '',
  imgClassName = '',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  return (
    <div
      className={`relative overflow-hidden rounded-[10px] border border-line bg-[rgb(28_8_9_/_0.55)] ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${imgClassName}`}
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="flex h-full min-h-24 w-full flex-col items-center justify-center gap-2 px-3 py-6 text-center"
          style={{
            backgroundImage:
              'repeating-linear-gradient(135deg, rgb(255 255 255 / 0.025) 0 8px, transparent 8px 16px)',
          }}
        >
          <FiImage aria-hidden="true" className="text-lg text-accent/50" />
          <span className="text-[10px] leading-tight font-semibold tracking-[0.16em] text-muted/70 uppercase">
            {label}
          </span>
        </div>
      )}
    </div>
  )
}
