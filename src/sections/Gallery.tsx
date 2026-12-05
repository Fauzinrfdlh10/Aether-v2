import MediaFrame from '../components/MediaFrame'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import { gallery } from '../data/content'
import { galleryImage } from '../lib/media'

export default function Gallery() {
  // Section kosong tidak ditampilkan; muncul lagi saat data diisi.
  if (gallery.length === 0) return null

  return (
    <Section id="gallery">
      <SectionTitle>Gallery</SectionTitle>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {gallery.map((item) => (
          <figure key={item.title} data-reveal className="card group p-3">
            <MediaFrame
              src={galleryImage(item.image)}
              alt={item.subtitle ? `${item.title} — ${item.subtitle}` : item.title}
              label="Foto kegiatan"
              className="aspect-[4/3] w-full"
              imgClassName="transition-transform duration-700 mouse:group-hover:scale-[1.04]"
            />
            <figcaption className="px-1 pt-3 pb-1">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[12px] font-bold tracking-[0.05em] text-white uppercase">
                  {item.title}
                </p>
              </div>
              <p className="mt-1 text-[11px] text-muted">{item.subtitle}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
