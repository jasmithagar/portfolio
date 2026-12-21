import { Link } from 'react-router'
import { projects } from '@/lib/site'
/**
 * Left-hand project navigation used on the Equal Games and Beauty Bucket pages:
 * every project is listed, and the current one expands to show its sections.
 */
export default function ProjectSidebar({ current }) {
  return (
    <nav
      aria-label="Projects"
      className="sticky top-6 flex flex-col gap-6 px-7 pt-8"
    >
      {projects.map((project) => {
        const isCurrent = project.slug === current
        return (
          <div
            key={project.slug}
            className={isCurrent ? 'text-plum' : 'text-plum/80'}
          >
            <Link
              to={`/work/${project.slug}`}
              aria-current={isCurrent ? 'page' : undefined}
              className="font-inter text-[19.5px] leading-[1.35] font-medium italic hover:underline"
            >
              {project.shortTitle}
            </Link>
            {isCurrent ? (
              <ul className="mt-2 flex flex-col gap-2 pl-3 font-inter text-[14.2px] leading-[1.35]">
                {project.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="hover:underline">
                      – {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )
      })}
    </nav>
  )
}
