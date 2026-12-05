import type { ReactNode } from 'react'
import { dockLinks, profile } from '../data/content'
import { contactIcon } from '../lib/icons'

interface DockItem {
  key: string
  label: string
  href: string
  icon: ReactNode
}

const items: DockItem[] = [
  { key: 'email', label: 'Email', href: dockLinks.email, icon: contactIcon('email') },
  {
    key: 'instagram',
    label: 'Instagram',
    href: dockLinks.instagram,
    icon: contactIcon('instagram'),
  },
  { key: 'github', label: 'GitHub', href: dockLinks.github, icon: contactIcon('github') },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: dockLinks.linkedin,
    icon: contactIcon('linkedin'),
  },
  { key: 'cv', label: 'CV', href: dockLinks.cv || profile.cvUrl, icon: contactIcon('cv') },
]

export default function Dock() {
  // Hanya link yang benar-benar ada yang ditampilkan.
  const visible = items.filter((item) => item.href.length > 0)
  if (visible.length === 0) return null

  return (
    <aside
      aria-label="Ikon sosial"
      className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2"
    >
      <ul className="flex items-center gap-1.5 rounded-full border border-line bg-[rgb(9_1_2_/_0.45)] p-1.5 backdrop-blur-md">
        {visible.map((item) => (
          <li key={item.key}>
            <a
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={item.label}
              className="group relative grid h-8 w-8 place-items-center rounded-full border border-line bg-[rgb(10_2_3_/_0.5)] text-muted backdrop-blur-md transition duration-300 hover:scale-110 hover:border-accent hover:bg-accent hover:text-white"
            >
              <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 rounded bg-accent px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] whitespace-nowrap text-white uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                {item.label}
              </span>
              <span aria-hidden="true" className="text-[14px]">
                {item.icon}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
