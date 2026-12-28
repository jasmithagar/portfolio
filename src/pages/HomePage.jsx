import { Link } from 'react-router'
import PageShell from '@/components/PageShell'
import usePageTitle from '@/lib/usePageTitle'
import { projects, site } from '@/lib/site'
import { asset } from '@/lib/asset'
export default function HomePage() {
  usePageTitle(null)
  return (
    <PageShell background="bg-black" navShadow>
      <Hero />
      <SkillsTicker />
      <SelectedWorks />
    </PageShell>
  )
}
/**
 * Sized in --u, one pixel of the 1281px wide Figma frame. Below md the name
 * fills most of the screen instead.
 */
function Hero() {
  return (
    <section className="@container overflow-hidden bg-sky">
      <div className="relative mx-auto max-w-[1440px] [--u:min(100cqw/1281,1.125px)] md:h-[calc(600*var(--u))]">
        <h1 className="px-5 py-24 md:absolute md:top-[calc(131*var(--u))] md:left-[calc(21*var(--u))] md:p-0">
          <img
            src={asset('/images/home/name.webp')}
            alt="Jasmitha Garre"
            width={689}
            height={268}
            className="h-auto w-full md:w-[calc(689*var(--u))]"
          />
        </h1>
      </div>
    </section>
  )
}
function SkillsTicker() {
  const items = site.skills.join(' · ')
  return (
    <section
      aria-label="Skills and interests"
      className="overflow-hidden border border-white bg-sky py-[23px]"
    >
      <p className="sr-only">{site.skills.join(', ')}</p>
      <div aria-hidden="true" className="flex w-max animate-ticker">
        {[0, 1].map((copy) => (
          <span
            key={copy}
            className="pl-[27px] font-azeret text-xl leading-[1.55] whitespace-pre text-cocoa-soft sm:text-2xl"
          >
            {items} ·
          </span>
        ))}
      </div>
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
