import Card from '../components/Card'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import { awards } from '../data/content'

export default function Awards() {
  // Section kosong tidak ditampilkan; muncul lagi saat data diisi.
  if (awards.length === 0) return null

  return (
    <Section id="awards">
      <SectionTitle>Honors &amp; Awards</SectionTitle>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {awards.map((award, index) => (
          <Card key={award.title} className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span
                aria-hidden="true"
                className="font-display text-2xl leading-none text-accent/60"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-sm text-accent">
                ✦
              </span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="text-[13px] font-bold tracking-[0.06em] text-white uppercase">
                  {award.title}
                </h3>
              </div>
              <p className="mt-1 text-[11px] font-semibold tracking-[0.14em] text-accent-soft uppercase">
                {award.giver}
              </p>
            </div>
            <p className="text-[12px] leading-relaxed text-muted">{award.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
