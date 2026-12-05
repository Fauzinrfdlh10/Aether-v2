import { profile } from '../data/content'

// Dihitung sekali di luar komponen agar render tetap murni.
const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1100px] px-5 pt-2 pb-8 sm:px-6">
      <p className="border-t border-accent/25 pt-4 text-[9px] font-semibold tracking-[0.18em] text-accent/80 uppercase">
        © {year} {profile.fullName} · Dibangun dengan React, TypeScript, dan GSAP
      </p>
    </footer>
  )
}
