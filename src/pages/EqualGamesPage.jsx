import PageShell from '@/components/PageShell'
import usePageTitle from '@/lib/usePageTitle'
import CaseStudyLayout, {
  Body,
  Caption,
  CaseStudyTitle,
  ProjectFacts,
  SectionHeading,
} from '@/components/case-study/CaseStudyLayout'
import ProjectSidebar from '@/components/case-study/ProjectSidebar'
// TODO: add the live Equal Games site URL.
const websiteUrl = null
const studies = [
  {
    label: 'Old',
    navColor: '#d9d2d0',
    serif: false,
    heading: 'equal games',
    tagline: 'Accessible games, together.',
    tiles: ['#e8e2df', '#e8e2df', '#e8e2df'],
  },
  {
    label: 'Figma',
    navColor: '#d9d2d0',
    serif: false,
    heading: 'equal games',
    tagline: 'Accessible games, together.',
    tiles: ['#e8e2df', '#e8e2df', '#e8e2df'],
  },
  {
    label: 'New',
    navColor: '#332653',
    serif: true,
    heading: 'equal games',
    tagline: 'Everyone gets to play.',
    tiles: ['#d8d1ed', '#f1dbb8', '#d9e5da'],
  },
]
function WebsiteStudy({ study }) {
  const font = study.serif ? 'font-dm-serif' : 'font-dm-sans'
  return (
    <figure className="flex flex-col items-center gap-4">
      <figcaption className="font-azeret text-[20.5px] leading-[1.45] font-bold text-plum">
        {study.label}
      </figcaption>
      <div className="w-full rounded-3xl bg-black p-[14px]">
        <div className="overflow-hidden rounded-[4.5px] bg-[#fffcfa] pb-4">
          <div
            className="h-[17px]"
            style={{ backgroundColor: study.navColor }}
          />
          <div className={`px-3 pt-3 text-plum ${font}`}>
            <p
              className={
                study.serif
                  ? 'text-[18.7px] leading-[1.25]'
                  : 'text-[14.2px] leading-[1.25]'
              }
            >
              {study.heading}
            </p>
            <p
              className={`mt-2.5 ${study.serif ? 'text-[15.1px]' : 'text-[10.7px]'} leading-[1.25]`}
            >
              {study.tagline}
            </p>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2 px-3">
            {study.tiles.map((color, i) => (
              <div
                key={i}
                className="h-8 rounded-[3.5px]"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </div>
    </figure>
  )
}
export default function EqualGamesPage() {
  usePageTitle('Equal Games')
  return (
    <PageShell background="bg-lilac">
      <CaseStudyLayout sidebar={<ProjectSidebar current="equal-games" />}>
        <CaseStudyTitle
          title="Equal Games"
          subtitle="Learn Web Accessibility Through Games"
        />
        <ProjectFacts
          facts={[
            { label: 'ROLE', value: 'Web Developer' },
            { label: 'TEAM', value: 'Equal Games' },
            { label: 'DURATION', value: 'SPRING 2026' },
            { label: 'TOOLS', value: 'React, JavaScript, HTML, CSS' },
          ]}
        />

        <section className="mt-12">
          <SectionHeading id="background">Background:</SectionHeading>
          <Body className="mt-3">
            A website concept centered on accessible play. The direction brings
            a clear hierarchy, welcoming language, and an easy-to-scan path to
            exploring games.
          </Body>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {studies.map((study) => (
              <WebsiteStudy key={study.label} study={study} />
            ))}
          </div>
          <Caption>
            Illustrative layout progression — not original project screenshots.
          </Caption>
        </section>

        <section className="mt-14 flex flex-wrap items-baseline gap-x-[9px] gap-y-2">
          <div className="w-[231px]">
            <SectionHeading id="website">Website:</SectionHeading>
          </div>
          {websiteUrl ? (
            <a
              href={websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="font-inter text-[15px] leading-[1.45] text-plum underline-offset-4 hover:underline"
            >
              Visit the website ↗
            </a>
          ) : (
            <p className="font-inter text-[15px] leading-[1.45] text-plum">
              Website link to add ↗
            </p>
          )}
        </section>

        <section className="mt-14">
          <SectionHeading id="thoughts">Thoughts:</SectionHeading>
          <p className="mt-6 max-w-[640px] font-inter text-base leading-normal text-plum">
            Accessibility belongs in the starting point, not just the finishing
            touches. Next, explore keyboard navigation, readable contrast, and
            clearer feedback throughout the game journey.
          </p>
        </section>
      </CaseStudyLayout>
    </PageShell>
  )
}
