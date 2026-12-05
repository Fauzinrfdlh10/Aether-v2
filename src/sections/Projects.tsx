import { FiArrowUpRight } from 'react-icons/fi'
import MediaFrame from '../components/MediaFrame'
import Section from '../components/Section'
import SectionTitle from '../components/SectionTitle'
import { projects, projectsArchiveUrl } from '../data/content'
import { projectImage } from '../lib/media'

export default function Projects() {
  // Section kosong tidak ditampilkan; muncul lagi saat data proyek diisi.
  if (projects.length === 0) return null

  return (
    <Section id="projects">
      <SectionTitle
        aside={
          projectsArchiveUrl ? (
            <a
              href={projectsArchiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] text-muted uppercase transition-colors mouse:hover:text-accent"
            >
              Explore all projects
              <FiArrowUpRight
                aria-hidden="true"
                className="transition-transform mouse:group-hover:translate-x-0.5 mouse:group-hover:-translate-y-0.5"
              />
            </a>
          ) : null
        }
      >
        Featured Projects
      </SectionTitle>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {projects.map((project, index) => {
          const number = String(index + 1).padStart(2, '0')
          const content = (
            <>
              <MediaFrame
                src={projectImage(project.image)}
                alt={`Pratinjau proyek ${project.title}`}
                label="Pratinjau proyek"
                className="aspect-[16/10] w-full"
              />

              <div className="mt-3 flex items-start justify-between gap-4 px-1 pb-1">
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm leading-none text-accent">{number}</p>
                </div>
                  <h3 className="mt-1.5 truncate text-[13px] font-bold tracking-[0.05em] text-white uppercase">
                    {project.title}
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-line px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-muted uppercase"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <span
                  aria-hidden="true"
                  className="mt-4 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors mouse:group-hover:border-accent mouse:group-hover:bg-accent mouse:group-hover:text-white"
                >
                  <FiArrowUpRight />
                </span>
              </div>
            </>
          )

          return project.link ? (
            <a
              key={project.title}
              data-reveal
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="card group p-3"
            >
              {content}
            </a>
          ) : (
            <div key={project.title} data-reveal className="card group p-3">
              {content}
            </div>
          )
        })}
      </div>
    </Section>
  )
}
