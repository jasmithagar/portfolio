import { Link } from 'react-router'
import PageShell from '@/components/PageShell'
import usePageTitle from '@/lib/usePageTitle'
import { featuredProjects, site } from '@/lib/site'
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
// Two columns of photos. The left one sits higher, so its first photo is cut off.
const photoColumns = [
  {
    className: 'top-[calc(-189*var(--u))]',
    photos: [
      { file: 'concert', alt: 'A band on stage, seen from the crowd' },
      { file: 'plane-window', alt: 'Clouds at sunset through a plane window' },
      { file: 'palm-trees', alt: 'A row of palm trees under a blue sky' },
    ],
  },
  {
    className: 'top-[calc(-14*var(--u))]',
    photos: [
      { file: 'matcha', alt: 'Two iced strawberry matcha drinks' },
      { file: 'gowns', alt: 'Draped gowns on mannequins in a museum' },
      { file: 'flat-lay', alt: 'An iced matcha, sunglasses and lip gloss on a table' },
    ],
  },
]
/**
 * Sized in --u, one pixel of the 1281px wide Figma frame, so the lettering and
 * photos keep their proportions. Below md the name sits above the photos.
 */
function Hero() {
  return (
    <section className="@container overflow-hidden bg-sky">
      <div className="relative mx-auto max-w-[1440px] [--u:calc(100cqw/600)] md:h-[calc(782*var(--u))] md:[--u:min(100cqw/1281,1.125px)]">
        <h1 className="flex justify-center py-12 md:absolute md:top-[calc(244*var(--u))] md:left-[calc(63*var(--u))] md:block md:py-0">
          <img
            src="/images/home/name-script.svg"
            alt="Jasmitha Garre"
            width={417}
            height={324}
            className="h-auto w-[calc(417*var(--u))]"
          />
        </h1>
        <div className="relative h-[calc(782*var(--u))] overflow-hidden md:absolute md:inset-y-0 md:right-0 md:w-[calc(605*var(--u))]">
          <p className="absolute bottom-[calc(12*var(--u))] left-0 rotate-180 font-dm-sans text-[calc(24*var(--u))] leading-[1.3] font-semibold text-[#81b4c9] [writing-mode:vertical-rl]">
            what is jasmitha up to?
          </p>
          {photoColumns.map(({ className, photos }, column) => (
            <div
              key={photos[0].file}
              className={`absolute flex w-[calc(264*var(--u))] flex-col gap-[calc(17*var(--u))] ${column === 0 ? 'right-[calc(296*var(--u))]' : 'right-[calc(12*var(--u))]'} ${className}`}
            >
              {photos.map(({ file, alt }) => (
                <img
                  key={file}
                  src={`/images/home/photos/${file}.jpg`}
                  alt={alt}
                  width={792}
                  height={951}
                  className="h-auto w-full"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
function SkillsTicker() {
  const items = site.skills.join(' · ')
  return (
    <section
      aria-label="Skills and interests"
      className="overflow-hidden border border-white bg-sky py-4"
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
    <section id="selected-works" className="bg-black">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-16 md:flex-row md:items-center md:gap-[37px] md:pr-8 md:pb-[61px] md:pl-[66px]">
        <h2 className="shrink-0 font-helvetica text-[40px] leading-[40px] font-bold text-ice md:w-[193px] md:text-[48px]">
          three selected works
        </h2>
        <ul className="grid flex-1 gap-6 sm:grid-cols-3 md:gap-[37px]">
          {featuredProjects.map((project) => (
            <li key={project.slug}>
              <Link
                to={`/work/${project.slug}`}
                className="group relative block aspect-[293/226] overflow-hidden bg-cocoa outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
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
