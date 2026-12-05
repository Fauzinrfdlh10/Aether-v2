import { FiStar } from 'react-icons/fi'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import { ambitionQuote, profile, skills } from '../data/content'
import { skillIcon } from '../lib/skillIcons'

export default function Skills() {
  if (skills.length === 0 && ambitionQuote.length === 0) return null

  return (
    <Section id="skills">
      <SectionTitle>Skills &amp; Tech Stack</SectionTitle>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Panel kiri: grid skill */}
        <div data-reveal className="card lg:col-span-2">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
            {skills.map((skill) => (
              <div
                key={skill.name}
                data-skill-item
                className="group flex flex-col items-center gap-1.5 rounded-[8px] border border-transparent px-1 py-2.5 transition-colors mouse:hover:border-line mouse:hover:bg-white/[0.03]"
              >
                <span className="grid aspect-square w-full max-w-[46px] place-items-center rounded-[8px] border border-line bg-[rgb(225_11_44_/_0.1)] text-lg text-accent transition-colors mouse:group-hover:bg-accent mouse:group-hover:text-white">
                  {skillIcon(skill.name)}
                </span>
                <span className="line-clamp-2 text-center text-[10px] leading-tight font-semibold tracking-[0.08em] text-muted uppercase">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Panel kanan: kutipan cita-cita */}
        <div
          data-reveal
          className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-[10px] border border-accent/25 bg-[rgb(225_11_44_/_0.16)] p-5 backdrop-blur-md"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-2 font-display text-8xl leading-none text-white/10"
          >
            &rdquo;
          </span>

          <p className="font-script text-xl leading-snug text-white sm:text-2xl">
            {ambitionQuote}
          </p>

          <div>
            <div className="mb-2 flex gap-1 text-accent">
              {Array.from({ length: 5 }, (_, index) => (
                <FiStar key={index} aria-hidden="true" className="fill-current" />
              ))}
            </div>
            <p className="font-display text-lg leading-none tracking-wide uppercase">
              {profile.shortName}
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.16em] text-white/70 uppercase">
              {profile.roles[0]}
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
