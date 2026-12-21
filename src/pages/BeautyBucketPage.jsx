import PageShell from '@/components/PageShell'
import usePageTitle from '@/lib/usePageTitle'
import CaseStudyLayout, {
  Body,
  Caption,
  CaseStudyTitle,
  SectionHeading,
} from '@/components/case-study/CaseStudyLayout'
import ProjectSidebar from '@/components/case-study/ProjectSidebar'
const facts = [
  { label: 'YEAR', value: 'To add' },
  { label: 'ROLE', value: 'Design & development' },
  { label: 'DURATION', value: 'To add' },
]
const wireframes = [
  {
    title: 'Discover your favorites',
    subtitle: 'Explore categories and find your next essential.',
    tiles: ['Skincare', 'Makeup', 'Haircare'],
  },
  {
    title: 'Your beauty collection',
    subtitle: 'Keep the things you love, together.',
    tiles: ['Daily routine', 'Saved favorites', 'To try next'],
  },
]
const categories = [
  { name: 'Skin', color: '#e8c5ae' },
  { name: 'Makeup', color: '#dab8c9' },
  { name: 'Hair', color: '#dcd4bc' },
]
const collections = [
  { name: 'The daily routine', color: '#f0e4da' },
  { name: 'A little color', color: '#f1dde4' },
  { name: 'Next on the list', color: '#ebe9d8' },
]
const nextSteps = [
  {
    title: 'Prototype',
    body: 'Link discovery, saved favorites, and the bucket to explore the full journey.',
  },
  {
    title: 'Code',
    body: 'Translate the interface into reusable React components and responsive layouts.',
  },
]
function Wireframe({ title, subtitle, tiles }) {
  return (
    <div className="rounded-[7px] bg-[#fcfaf8] px-4 pt-3 pb-5 font-dm-sans text-plum">
      <p className="text-[9.8px] leading-[1.25]">BEAUTY BUCKET</p>
      <div className="mt-3 h-px bg-[#d8d0ca]" />
      <p className="mt-4 text-[17.8px] leading-[1.25]">{title}</p>
      <p className="mt-2 text-[9.8px] leading-[1.25]">{subtitle}</p>
      <div className="mt-5 grid grid-cols-3 gap-2.5">
        {tiles.map((tile) => (
          <div
            key={tile}
            className="flex h-[73px] items-center rounded-[4.5px] bg-[#e7e2dd] px-2 text-[10.7px]"
          >
            {tile}
          </div>
        ))}
      </div>
    </div>
  )
}
function SiteHeader() {
  return (
    <>
      <div className="flex items-baseline justify-between">
        <p className="font-dm-serif text-[17.8px] leading-[1.25]">
          beauty bucket
        </p>
        <p className="text-[8px] leading-[1.25] whitespace-pre">
          Discover My bucket
        </p>
      </div>
      <div className="mt-3 h-px bg-[#e1d3cb]" />
    </>
  )
}
function DiscoverScreen() {
  return (
    <div className="rounded-lg bg-[#fffaf5] px-4 pt-3 pb-5 font-dm-sans text-plum">
      <SiteHeader />
      <div className="px-1">
        <p className="mt-5 text-[7.1px] leading-[1.25]">
          YOUR NEXT EVERYDAY ESSENTIAL
        </p>
        <p className="mt-2 font-dm-serif text-[31px] leading-[1.25]">
          Beauty that
          <br />
          feels like you.
        </p>
        <p className="mt-3 text-[9.8px] leading-[1.25]">
          Find your favorites. Build your own bucket.
        </p>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-2">
        {categories.map((c) => (
          <div
            key={c.name}
            className="h-[73px] rounded-lg px-3 pt-4"
            style={{ backgroundColor: c.color }}
          >
            <p className="font-dm-serif text-[20.4px] leading-[1.25]">
              {c.name}
            </p>
            <p className="mt-1 text-[8px] leading-[1.25] whitespace-pre">
              Explore →
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
function BucketScreen() {
  return (
    <div className="rounded-lg bg-[#fffaf5] px-4 pt-3 pb-5 font-dm-sans text-plum">
      <SiteHeader />
      <div className="px-1">
        <p className="mt-5 font-dm-serif text-[28.4px] leading-[1.25]">
          My beauty bucket
        </p>
        <p className="mt-2 text-[9.8px] leading-[1.25]">
          All your everyday favorites, in one place.
        </p>
      </div>
      <ul className="mt-8 flex flex-col gap-2">
        {collections.map((c) => (
          <li
            key={c.name}
            className="flex h-[36px] items-center justify-between rounded-md px-3 text-[10.7px]"
            style={{ backgroundColor: c.color }}
          >
            {c.name}
            <span aria-hidden="true" className="text-[11.5px]">
              →
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default function BeautyBucketPage() {
  usePageTitle('Beauty Bucket')
  return (
    <PageShell background="bg-lilac">
      <CaseStudyLayout sidebar={<ProjectSidebar current="beauty-bucket" />}>
        <CaseStudyTitle title="Beauty Bucket" />
        <dl className="mx-auto mt-6 grid max-w-[733px] gap-3.5 sm:grid-cols-3">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="flex h-[69px] flex-col gap-3 rounded-3xl bg-plum px-4 pt-2.5 text-white"
            >
              <dt className="font-azeret text-[9.8px] leading-[1.35]">
                {fact.label}
              </dt>
              <dd className="font-inter text-[14.2px] leading-[1.35]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <section className="mt-12">
          <SectionHeading>Description:</SectionHeading>
          <Body className="mt-3">
            A concept for discovering beauty favorites and bringing them
            together in one place. The journey moves from an initial layout to a
            warmer, more personal interface.
          </Body>
        </section>

        <section className="mt-12">
          <SectionHeading id="low-fis">Low-fis:</SectionHeading>
          <div className="mt-3 grid gap-3 rounded-3xl bg-black p-6 md:grid-cols-2">
            {wireframes.map((w) => (
              <Wireframe key={w.title} {...w} />
            ))}
          </div>
          <Caption>
            Exploratory wireframes based on the sketched page structure.
          </Caption>
        </section>

        <section className="mt-12">
          <SectionHeading id="high-fis">High-fis:</SectionHeading>
          <div className="mt-3 rounded-3xl bg-black px-6 pt-4 pb-7">
            <div className="flex flex-wrap justify-between gap-2 font-dm-sans text-[9.8px] leading-[1.25] text-white">
              <p>BEAUTY BUCKET / DISCOVER &amp; SAVE</p>
              <p className="text-[8.9px]">ILLUSTRATIVE UI CONCEPTS</p>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              <DiscoverScreen />
              <BucketScreen />
            </div>
          </div>
          <Caption>
            Concept previews are editable, ready to replace with final project
            screens.
          </Caption>
        </section>

        <section className="mt-14">
          <SectionHeading id="next-steps">Next steps:</SectionHeading>
          <ul className="mt-4 flex flex-col gap-6 font-inter text-plum">
            {nextSteps.map((step) => (
              <li key={step.title}>
                <p className="text-[19.5px] leading-[1.25]">– {step.title}</p>
                <p className="mt-3 pl-6 text-[15px] leading-[1.25]">
                  {step.body}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </CaseStudyLayout>
    </PageShell>
  )
}
