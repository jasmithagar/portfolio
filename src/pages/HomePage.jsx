import { Link } from 'react-router'
import PageShell from '@/components/PageShell'
import usePageTitle from '@/lib/usePageTitle'
import { featuredProjects, site } from '@/lib/site'
export default function HomePage() {
  usePageTitle(null)
  return (
    <PageShell background="bg-black" variant="home" navBackground="bg-sky" navTone="light">
      <Hero />
      <SkillsTicker />
      <SelectedWorks />
    </PageShell>
  )
}
/**
 * The polka dots and lace doily are one image, so the lettering is sized in
 * --u, one pixel of the 1281 x 853 Figma hero, to stay centered on the doily.
 * Below md the image is cropped to a square so the doily fills the screen.
 * Below xl the top padding moves the doily clear of the navbar.
 */
function Hero() {
  return (
    <section id="about" className="@container bg-espresso pt-11 xl:pt-0">
      <div className="relative h-[calc(853*var(--u))] overflow-hidden [--u:calc(100cqw/853)] md:[--u:calc(100cqw/1281)]">
        <img
          src="/images/home/hero-doily.png"
          alt=""
          width={1366}
          height={768}
          className="absolute inset-0 size-full object-cover"
        />
        <h1 className="absolute inset-0 text-black">
          <img
            src="/images/home/name-lettering.svg"
            alt="Jasmitha Garre’s"
            width={535}
            height={41}
            className="absolute top-[calc(349*var(--u))] left-1/2 h-auto w-[calc(535*var(--u))] max-w-none -translate-x-1/2"
          />{' '}
          <span className="absolute inset-x-0 top-[calc(363*var(--u))] text-center font-serif-pro text-[calc(128*var(--u))] leading-[1.26]">
            portfolio
          </span>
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
      className="overflow-hidden bg-sky py-[18px]"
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
    <section className="border-y border-white bg-black">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:gap-[37px] md:px-8 md:pt-[43px] md:pb-[27px] xl:pr-[82px]">
        <h2 className="shrink-0 font-helvetica text-[40px] leading-[40px] font-bold text-ice md:w-[220px] md:text-[48px]">
          three selected works
        </h2>
        <ul className="grid flex-1 gap-6 sm:grid-cols-3 md:gap-[37px]">
          {featuredProjects.map((project) => (
            <li key={project.slug}>
              <Link
                to={`/work/${project.slug}`}
                className="group relative block aspect-[332/229] overflow-hidden bg-cocoa outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
              >
                <img
                  src={project.preview}
                  alt=""
                  className="absolute inset-0 size-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex flex-col justify-end gap-1 bg-cocoa/85 p-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="font-anon text-sm tracking-[0.05em] text-sky uppercase">
                    {project.number} / {project.kicker}
                  </span>
                  <span className="font-figtree text-2xl font-bold">
                    {project.title}
                  </span>
                  <span className="font-figtree text-[15px] leading-snug text-white/85">
                    {project.summary}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
