import Card from '../components/Card'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import { services } from '../data/content'

export default function Services() {
  if (services.length === 0) return null

  return (
    <Section id="services">
      <SectionTitle aside={null}>What I Do</SectionTitle>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {services.map((service) => (
          <Card key={service.title} className="flex flex-col gap-3">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded-[8px] border border-line bg-[rgb(225_11_44_/_0.12)] text-base text-accent"
            >
              {service.icon}
            </span>
            <h3 className="text-[13px] font-bold tracking-[0.06em] text-white uppercase">
              {service.title}
            </h3>
            <p className="text-[12px] leading-relaxed text-muted">{service.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
