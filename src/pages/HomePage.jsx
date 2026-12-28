import { Link } from 'react-router'
import PageShell from '@/components/PageShell'
import usePageTitle from '@/lib/usePageTitle'
import { projects, site } from '@/lib/site'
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
      <div className="relative mx-auto max-w-[1440px] [--u:calc(100cqw/600)] md:h-[calc(770*var(--u))] md:[--u:min(100cqw/1281,1.125px)]">
        <h1 className="flex justify-center py-12 md:absolute md:top-[calc(240*var(--u))] md:left-[calc(63*var(--u))] md:block md:py-0">
          <img
            src="/images/home/name-script.svg"
            alt="Jasmitha Garre"
            width={417}
            height={324}
            className="h-auto w-[calc(417*var(--u))]"
          />
        </h1>
        <div className="relative h-[calc(770*var(--u))] overflow-hidden md:absolute md:inset-y-0 md:right-0 md:w-[calc(605*var(--u))]">
          <p className="absolute bottom-[calc(25*var(--u))] left-[calc(4*var(--u))] rotate-180 font-dm-sans text-[calc(24*var(--u))] leading-[1.3] font-semibold text-[#81b4c9] [writing-mode:vertical-rl]">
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
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 pt-10 pb-8 sm:px-12">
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
                    src={project.preview}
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
