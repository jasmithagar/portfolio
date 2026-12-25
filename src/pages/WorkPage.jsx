import { Link } from 'react-router'
import PageShell from '@/components/PageShell'
import usePageTitle from '@/lib/usePageTitle'
import { featuredProjects } from '@/lib/site'

// How each preview sits in its brown box: centered with space around it, or filling it.
const previewFit = {
  todoist: 'object-contain px-6 py-5',
  costco: 'object-cover object-top',
}

export default function WorkPage() {
  usePageTitle('Projects')
  return (
    <PageShell background="bg-espresso" navBackground="bg-sky" navTone="light">
      <section className="flex h-[240px] flex-col items-center justify-center text-sky sm:h-[292px]">
        <p className="font-figtree text-[15px] leading-6 font-bold tracking-[0.12em] sm:text-[17px]">
          JASMITHA GARRE’S PORTFOLIO
        </p>
        <h1 className="font-script text-[72px] leading-[1.2] sm:text-[108px] sm:leading-[132px]">
          projects
        </h1>
      </section>

      <section className="px-5 pt-10 pb-14 sm:px-12">
        <div className="mx-auto flex max-w-[1184px] flex-col gap-6">
          <h2 className="font-figtree text-[28px] leading-[44px] font-bold text-white sm:text-4xl">
            three selected works
          </h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <Link
                  to={`/work/${project.slug}`}
                  className="flex h-full flex-col gap-4 rounded-3xl bg-sky px-4 pt-4 pb-[22px] text-cocoa outline-offset-4 transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <div className="aspect-[346/220] overflow-hidden rounded-xl bg-cocoa">
                    <img
                      src={project.preview}
                      alt={`${project.title} preview`}
                      className={`size-full ${previewFit[project.slug] ?? 'object-contain'}`}
                    />
                  </div>
                  <div className="flex flex-col gap-[7px] px-1">
                    <p className="font-anon text-sm leading-[18px] tracking-[0.05em] uppercase">
                      {project.number} / {project.kicker}
                    </p>
                    <h3 className="font-figtree text-2xl leading-[33px] font-bold xl:text-[26px]">
                      {project.title}
                    </h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  )
}
