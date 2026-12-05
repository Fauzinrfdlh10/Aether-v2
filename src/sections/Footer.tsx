import { footerNote, profile } from '../data/content'

// Dihitung sekali di luar komponen agar render tetap murni.
const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1180px] px-5 pt-2 pb-3 sm:px-6">
      <p className="text-[10px] leading-relaxed font-semibold tracking-[0.14em] text-white/60 uppercase">
        © {year} {profile.fullName} · {footerNote}
      </p>
    </footer>
  )
}
