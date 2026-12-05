import type { ReactNode } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import {
  community,
  connectProfiles,
  education,
  workExperience,
  type TimelineItem,
} from '../data/content'
import { contactIcon } from '../lib/icons'

function SubTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-3 flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-accent-soft uppercase">
      <span aria-hidden="true" className="block h-1 w-1 bg-accent" />
      {children}
    </h3>
  )
}

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={`${item.title}-${item.period}`} className="border-t border-line py-3 first:border-t-0 first:pt-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="flex flex-wrap items-center gap-1.5">
              <h4 className="text-[13px] font-bold tracking-[0.05em] text-white uppercase">
                {item.title}
              </h4>
            </span>
            <span className="text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-accent-soft uppercase">
              {item.period}
            </span>
          </div>
          <p className="mt-0.5 text-[10px] font-semibold tracking-[0.12em] text-muted uppercase">
            {item.place}
          </p>
          <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{item.description}</p>
        </li>
      ))}
    </ul>
  )
}

export default function Experience() {
  const hasEducation = education.length > 0
  const hasWork = workExperience.length > 0
  const hasCommunity = community.length > 0
  const hasProfiles = connectProfiles.some((link) => link.href.length > 0)

  // Tidak ada pendidikan maupun pengalaman kerja: section disembunyikan.
  if (!hasEducation && !hasWork) return null

  return (
    <Section id="experience">
      <SectionTitle>{hasWork ? 'Education & Work Experience' : 'Education'}</SectionTitle>

      <div className={`grid grid-cols-1 gap-4 ${hasCommunity ? 'lg:grid-cols-2' : ''}`}>
        {/* Panel pendidikan (+ pengalaman kerja bila ada) dan profil */}
        <div data-reveal className="card flex flex-col gap-6">
          {hasEducation && (
            <div>
              {/* Judul "Education" ganda dihindari saat belum ada pengalaman kerja. */}
              {hasWork && <SubTitle>Education</SubTitle>}
              <Timeline items={education} />
            </div>
          )}

          {hasWork && (
            <div>
              <SubTitle>Work Experience</SubTitle>
              <Timeline items={workExperience} />
            </div>
          )}

          {hasProfiles && (
            <div>
              <SubTitle>Connect &amp; Profiles</SubTitle>
              <ul className="space-y-1.5">
                {connectProfiles
                  .filter((link) => link.href.length > 0)
                  .map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="group flex items-center gap-2.5 rounded-[8px] px-1 py-1.5 transition-colors mouse:hover:bg-white/[0.04]"
                      >
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-[12px] text-accent">
                          {contactIcon(link.icon)}
                        </span>
                        <span className="text-[11px] font-semibold tracking-[0.1em] text-white uppercase">
                          {link.label}
                        </span>
                        <span className="truncate text-[11px] text-muted">{link.value}</span>
                        <FiArrowUpRight
                          aria-hidden="true"
                          className="ml-auto shrink-0 text-muted transition-colors mouse:group-hover:text-accent"
                        />
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </div>

        {hasCommunity && (
          <div data-reveal className="card">
            <SubTitle>Leadership &amp; Community</SubTitle>

            <ul className="space-y-3">
              {community.map((item) => (
                <li
                  key={item.title}
                  className="flex gap-3 border-t border-line pt-3 first:border-t-0 first:pt-0"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-[8px] border border-line bg-[rgb(225_11_44_/_0.1)] text-xs text-accent"
                  >
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <h4 className="text-[12px] font-bold tracking-[0.05em] text-white uppercase">
                        {item.title}
                      </h4>
                      <span className="text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-accent-soft uppercase">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  )
}
