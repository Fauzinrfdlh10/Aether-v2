import { footerNote, profile } from '../data/content'

// Dihitung sekali di luar komponen agar render tetap murni.
const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1100px] px-5 pb-8 sm:px-6">
      <div className="rounded-[10px] border border-line bg-[rgb(10_2_3_/_0.78)] px-4 py-3 backdrop-blur-md">
        <p className="text-[10px] font-semibold tracking-[0.16em] text-accent-soft uppercase">
          © {year} {profile.fullName} · {footerNote}
        </p>
      </div>
    </footer>
  )
}
