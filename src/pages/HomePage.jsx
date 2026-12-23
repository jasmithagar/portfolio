import { Link } from 'react-router'
import PageShell from '@/components/PageShell'
import Star from '@/components/Star'
import usePageTitle from '@/lib/usePageTitle'
import { featuredProjects, site } from '@/lib/site'
export default function HomePage() {
  usePageTitle(null)
  return (
    <PageShell background="bg-sky" variant="home">
      <Hero />
      <SkillsTicker />
      <SelectedWorks />
    </PageShell>
  )
}
function Bubble({ className }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute size-[50px] rounded-full border border-white/70 bg-[#8fb2ff]/80 shadow-[0_8px_10px_rgba(0,40,90,0.25)] ${className}`}
    />
  )
}
function Hero() {
  return (
    <section
      id="about"
      className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 pt-24 pb-10 md:h-[768px] md:p-0"
    >
      <h1 className="text-center text-white md:absolute md:inset-x-0 md:top-[277px]">
        <span className="block font-helvetica text-[26px] font-bold leading-[1.3] sm:text-[40px]">
          JASMITHA GARRE’S
        </span>
        <span className="-mt-3 block font-script text-[76px] leading-[1.3] sm:-mt-5 sm:text-[128px]">
          portfolio
        </span>
      </h1>

      <div className="relative mt-12 w-full max-w-[572px] md:absolute md:top-[535px] md:left-[60px] md:mt-0">
        <Bubble className="-top-[31px] -left-[9px]" />
        <p className="rounded-3xl bg-sky-deep px-[31px] py-4 font-azeret text-[17px] leading-[1.45] text-white md:min-h-[91px]">
          {site.intro}
        </p>
        <Bubble className="-right-[26px] -bottom-[19px]" />
      </div>

      <div className="relative mt-28 w-[220px] self-end md:absolute md:right-0 md:bottom-5 md:mt-0 md:w-[291px]">
        <Star
          className="absolute -top-[92px] right-[30px] w-[65px]"
          rotate={20}
        />
        <Star className="absolute -top-14 right-3 w-14" />
        <img
          src="/images/home/avatar.png"
          alt="Pixel-art avatar of Jasmitha"
          width={291}
          height={279}
          className="h-auto w-full [image-rendering:pixelated]"
        />
      </div>
    </section>
  )
}
function SkillsTicker() {
  const items = site.skills.join('  ·  ')
  return (
    <section
      aria-label="Skills and interests"
      className="overflow-hidden bg-navy py-[19px]"
    >
      <p className="sr-only">{site.skills.join(', ')}</p>
      <div aria-hidden="true" className="flex w-max animate-ticker">
        {[0, 1].map((copy) => (
          <span
            key={copy}
            className="pr-[2ch] pl-[27px] font-azeret text-xl leading-[1.55] whitespace-pre text-white sm:text-2xl"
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
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 md:h-[316px] md:flex-row md:items-center md:gap-[44px] md:py-0">
        <h2 className="shrink-0 font-helvetica text-[40px] leading-[40px] font-bold text-white md:w-[180px] md:text-[48px]">
          three selected works
        </h2>
        <ul className="grid flex-1 gap-6 sm:grid-cols-3 md:gap-[44px]">
          {featuredProjects.map((project) => (
            <li key={project.slug}>
              <Link
                to={`/work/${project.slug}`}
                className="group relative block aspect-[332/227] overflow-hidden bg-plum outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
              >
                <img
                  src={project.preview}
                  alt=""
                  className="absolute inset-0 size-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex flex-col justify-end gap-1 bg-plum/85 p-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="font-anon text-sm tracking-[0.05em] text-lilac uppercase">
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
