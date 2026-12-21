import { Link } from 'react-router'
import PageShell from '@/components/PageShell'
import usePageTitle from '@/lib/usePageTitle'
import { projects } from '@/lib/site'
export default function WorkPage() {
  usePageTitle('Projects')
  return (
    <PageShell background="bg-lilac">
      <section className="flex h-[240px] flex-col items-center justify-center text-plum sm:h-[292px]">
        <p className="font-figtree text-[15px] leading-6 font-bold tracking-[0.12em] sm:text-[17px]">
          JASMITHA GARRE’S PORTFOLIO
        </p>
        <h1 className="font-script text-[72px] leading-[1.2] sm:text-[108px] sm:leading-[132px]">
          projects
        </h1>
      </section>

      <section className="bg-black px-5 pt-10 pb-12 sm:px-12">
        <div className="mx-auto flex max-w-[1184px] flex-col gap-6">
          <h2 className="font-figtree text-[28px] leading-[44px] font-bold text-white sm:text-4xl">
            three selected works
          </h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link
                  to={`/work/${project.slug}`}
                  className="group flex flex-col gap-4 rounded-3xl bg-plum px-4 pt-4 pb-[22px] outline-offset-4 transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-lilac"
                >
                  <div className="relative h-48 overflow-hidden rounded-xl bg-lilac">
                    <img
                      src={project.preview}
                      alt={`${project.title} preview`}
                      className="absolute inset-0 size-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-[7px] px-1">
                    <p className="font-anon text-sm leading-[18px] tracking-[0.05em] text-lilac uppercase">
                      {project.number} / {project.kicker}
                    </p>
                    <p className="font-figtree text-[26px] leading-[33px] font-bold text-white">
                      {project.title}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="min-h-10 flex-1" />
    </PageShell>
  )
}
