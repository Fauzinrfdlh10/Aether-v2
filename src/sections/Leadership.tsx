import Card from '../components/Card'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import { leadership } from '../data/content'

export default function Leadership() {
  // Section kosong tidak ditampilkan; muncul lagi saat data diisi.
  if (leadership.length === 0) return null

  return (
    <Section>
      <SectionTitle>Leadership &amp; Certifications</SectionTitle>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {leadership.map((item) => (
          <Card key={item.title} className="flex flex-col gap-3">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded-[8px] border border-line bg-[rgb(225_11_44_/_0.12)] text-sm text-accent"
            >
              {item.icon}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="text-[13px] font-bold tracking-[0.06em] text-white uppercase">
                  {item.title}
                </h3>
              </div>
              <p className="mt-1 text-[11px] font-semibold tracking-[0.14em] text-accent-soft uppercase">
                {item.organizer}
              </p>
            </div>
            <p className="text-[12px] leading-relaxed text-muted">{item.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
