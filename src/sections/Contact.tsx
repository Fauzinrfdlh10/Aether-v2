import { FiArrowUpRight } from 'react-icons/fi'
import ActionButton from '../components/ActionButton'
import MediaFrame from '../components/MediaFrame'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import { contact } from '../data/content'
import { contactIcon } from '../lib/icons'

export default function Contact() {
  // Hanya kontak yang linknya sudah ada (diketahui) yang ditampilkan.
  const activeLinks = contact.links.filter((link) => link.href.length > 0)
  const location = contact.links.find((link) => link.icon === 'location')
  const emailLink = activeLinks.find((link) => link.icon === 'email')

  return (
    <Section id="contact">
      <SectionTitle>Contact</SectionTitle>

      <div data-reveal className="card p-5 sm:p-7">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_0.85fr_0.9fr]">
          {/* Kolom 1: ajakan */}
          <div>
            <h3 className="font-display text-[clamp(2rem,4.6vw,3.4rem)] leading-[0.95] tracking-tight uppercase">
              {contact.heading}{' '}
              <span aria-hidden="true" className="text-accent">
                ✦
              </span>
            </h3>
            <p className="mt-4 max-w-[38ch] text-[13px] leading-relaxed text-muted">
              {contact.invite}
            </p>
            <div className="mt-6">
              <ActionButton href={emailLink?.href ?? ''} emptyNote="Email belum diisi">
                Say hello
                <FiArrowUpRight aria-hidden="true" className="text-sm" />
              </ActionButton>
            </div>
          </div>

          {/* Kolom 2: daftar kontak yang sudah diketahui */}
          <ul className="space-y-2.5">
            {activeLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-2.5 rounded-[8px] px-1 py-1 transition-colors mouse:hover:bg-white/[0.04]"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-[13px] text-accent">
                    {contactIcon(link.icon)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold tracking-[0.16em] text-muted uppercase">
                      {link.label}
                    </span>
                    <span className="block truncate text-[12px] text-white">{link.value}</span>
                  </span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="ml-auto shrink-0 text-muted transition-colors mouse:group-hover:text-accent"
                  />
                </a>
              </li>
            ))}

            {location && (
              <li className="flex items-center gap-2.5 px-1 py-1">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-[13px] text-accent">
                  {contactIcon('location')}
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold tracking-[0.16em] text-muted uppercase">
                    {location.label}
                  </span>
                  <span className="block truncate text-[12px] text-white">{location.value}</span>
                </span>
              </li>
            )}
          </ul>

          {/* Kolom 3: mockup */}
          <div className="relative self-stretch">
            <MediaFrame
              src="/images/contact.svg"
              alt="Ilustrasi pratinjau tampilan website portofolio"
              label="Pratinjau website"
              className="mx-auto aspect-[3/4] w-full max-w-[280px] lg:max-w-none"
            />
          </div>
        </div>
      </div>
    </Section>
  )
}
