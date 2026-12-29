import { Link } from 'react-router'
import PageShell from '@/components/PageShell'
import SkillsTicker from '@/components/SkillsTicker'
import usePageTitle from '@/lib/usePageTitle'
import { projects } from '@/lib/site'
import { asset } from '@/lib/asset'
export default function HomePage() {
  usePageTitle(null)
  return (
    <PageShell background="bg-black" navShadow>
      {/* The first screen: nav bar (71px), hero and skills fill the window. */}
      <div className="flex min-h-[calc(100svh-71px)] flex-col">
        <Hero />
        <SkillsTicker />
      </div>
      <SelectedWorks />
    </PageShell>
  )
}
/** Takes the height the skills row leaves free. */
function Hero() {
  return (
    <section className="@container flex flex-1 flex-col justify-center overflow-hidden bg-wine text-white">
      <h1 className="mx-auto w-full max-w-[1440px] px-5 py-16 font-figtree text-[clamp(38px,5cqw,72px)] leading-[1.0625] font-extrabold italic sm:px-[47px]">
        jasmitha garre’s
        <br />
        portfolio
      </h1>
    </section>
  )
}
function SelectedWorks() {
  return (
    <section id="selected-works" className="bg-black text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 pt-10 pb-8 sm:px-12 md:pt-5 md:pb-11">
        <h2 className="font-figtree text-[28px] leading-[44px] font-bold sm:text-4xl sm:leading-[44px]">
          selected works
        </h2>
        <ul className="grid gap-10 md:grid-cols-2 md:gap-x-14 md:gap-y-[61px] md:p-4 md:pb-0">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                to={`/work/${project.slug}`}
                className="group flex flex-col gap-4 rounded-[19px] outline-offset-8 focus-visible:outline-2 focus-visible:outline-white"
              >
                <div className="aspect-[1093/695] overflow-hidden rounded-[19px] bg-white">
                  <img
                    src={asset(project.preview)}
                    alt=""
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-2 px-1">
                  <p className="font-anon text-base leading-[18px] tracking-[0.05em] uppercase">
                    {project.number} / {project.kicker}
                  </p>
                  <h3 className="font-figtree text-2xl leading-[33px] font-bold">
                    {project.title}
                  </h3>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
