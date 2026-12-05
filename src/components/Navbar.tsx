import { useEffect, useRef, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { navItems, profile } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'

const sectionIds = ['hero', ...navItems.map((item) => item.id)]

export default function Navbar() {
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButtonRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="fixed inset-x-3 top-3 z-50 md:inset-x-5 md:top-4">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-3 rounded-full border border-line bg-[rgb(10_2_3_/_0.55)] px-3 py-2 backdrop-blur-md md:px-4"
      >
        <a
          href="#hero"
          className="flex shrink-0 items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.16em] whitespace-nowrap uppercase md:text-[11px]"
        >
          <span className="text-white">{profile.shortName}</span>
          <span aria-hidden="true" className="text-accent">
            ·
          </span>
          <span className="hidden text-muted sm:inline">{profile.profession}</span>
        </a>

        {/* Menu desktop */}
        <ul className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`block rounded-full px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors lg:text-[10.5px] ${
                    isActive ? 'bg-accent text-white' : 'text-muted mouse:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Tombol menu HP */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          className="grid h-8 w-8 place-items-center rounded-full border border-line text-white transition-colors mouse:hover:bg-accent md:hidden"
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </nav>

      {/* Menu HP */}
      {open && (
        <div
          id="menu-mobile"
          className="mx-auto mt-2 w-full max-w-[1180px] rounded-2xl border border-line bg-[rgb(10_2_3_/_0.92)] p-2 backdrop-blur-md md:hidden"
        >
          <ul className="grid grid-cols-2 gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`block rounded-xl px-3 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase ${
                      isActive ? 'bg-accent text-white' : 'text-muted'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </header>
  )
}
