import Card from '../components/Card'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import { philosophy } from '../data/content'

export default function Philosophy() {
  if (philosophy.length === 0) return null

  return (
    <Section>
      <SectionTitle>Philosophy &amp; Career Objective</SectionTitle>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {philosophy.map((item, index) => (
          <Card key={item.title} className="relative overflow-hidden">
            <span
              aria-hidden="true"
              className="font-display text-4xl leading-none text-accent/35"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-3 text-[13px] font-bold tracking-[0.06em] text-white uppercase">
              {item.title}
            </h3>
            <p className="mt-2 text-[12px] leading-relaxed text-muted">{item.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
