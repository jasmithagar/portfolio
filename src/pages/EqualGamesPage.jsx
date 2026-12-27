import PageShell from '@/components/PageShell'
import {
  CaseStudyBody,
  CaseStudyHero,
  Chapter,
  bodyText,
} from '@/components/case-study/CaseStudyParts'
import { getProject } from '@/lib/site'
import usePageTitle from '@/lib/usePageTitle'

const project = getProject('equal-games')
// The original site, still in use. TODO: swap in the new site once it launches.
const websiteUrl = 'https://gooddesignforall.com/a11y_new/#/'
const facts = [
  { label: 'Role', value: 'Web Developer' },
  { label: 'Duration', value: 'Spring 2026' },
  { label: 'Tools', value: 'React, JavaScript, HTML, CSS' },
  { label: 'Team', value: 'Equal Games' },
]
const newLayout = {
  label: 'New',
  navColor: '#332653',
  font: 'font-dm-serif',
  tagline: 'Everyone gets to play.',
  tiles: ['#d8d1ed', '#f1dbb8', '#d9e5da'],
}
const earlierLayout = {
  navColor: '#d9d2d0',
  font: 'font-dm-sans',
  tagline: 'Accessible games, together.',
  tiles: ['#e8e2df', '#e8e2df', '#e8e2df'],
}
const studies = [
  { ...earlierLayout, label: 'Old' },
  { ...earlierLayout, label: 'Figma' },
  newLayout,
]
/** Simple drawing of the site, sized in --u, 1/253 of its width. */
function WebsiteStudy({ study, className = 'rounded-lg' }) {
  const serif = study.font === 'font-dm-serif'
  return (
    <div className="@container">
      <div
        className={`h-[calc(143*var(--u))] overflow-hidden bg-[#fffcfa] text-plum [--u:calc(100cqw/253)] ${study.font} ${className}`}
      >
        <div
          className="h-[calc(17*var(--u))]"
          style={{ backgroundColor: study.navColor }}
        />
        <div className="px-[calc(11.6*var(--u))] pt-[calc(12*var(--u))] leading-[1.25]">
          <p
            className={
              serif
                ? 'text-[calc(18.7*var(--u))]'
                : 'text-[calc(14.25*var(--u))]'
            }
          >
            equal games
          </p>
          <p
            className={
              serif
                ? 'mt-[calc(5.5*var(--u))] text-[calc(15.1*var(--u))]'
                : 'mt-[calc(11*var(--u))] text-[calc(10.7*var(--u))]'
            }
          >
            {study.tagline}
          </p>
          <div
            className={`grid grid-cols-3 gap-[calc(8*var(--u))] ${serif ? 'mt-[calc(16*var(--u))]' : 'mt-[calc(21.5*var(--u))]'}`}
          >
            {study.tiles.map((color, i) => (
              <div
                key={i}
                className="h-[calc(32*var(--u))] rounded-[calc(3.6*var(--u))]"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
export default function EqualGamesPage() {
  usePageTitle('Equal Games')
  return (
    <PageShell background="bg-black">
      <CaseStudyHero
        title="EQUAL GAMES"
        keyword="ACCESSIBLE PLAY"
        keywordClass="px-[7px]"
        subtitle="Learn Web Accessibility Through Games"
        facts={facts}
        className="lg:min-h-[528px] lg:grid-cols-[370px_minmax(0,600px)] lg:justify-center lg:gap-14 lg:pt-[57px]"
      >
        <figure className="mx-auto w-full max-w-[600px]">
          <WebsiteStudy study={newLayout} className="rounded-[20px]" />
          <figcaption className="mt-6 font-azeret text-xs leading-[1.4]">
            Illustrative layout, not an original project screenshot.
          </figcaption>
        </figure>
      </CaseStudyHero>
      <CaseStudyBody sections={project.sections}>
        <Chapter id="background" title="background">
          <p className={`rounded-xl bg-sky px-3 py-3.5 text-cocoa ${bodyText}`}>
            A website concept centered on accessible play. The direction brings
            a clear hierarchy, welcoming language, and an easy-to-scan path to
            exploring games.
          </p>
          <div>
            <ul className="grid gap-4 sm:grid-cols-3">
              {studies.map((study) => (
                <li
                  key={study.label}
                  className="rounded-xl bg-sky px-3 pt-3.5 pb-3"
                >
                  <h3 className="mb-3 font-azeret text-base leading-[1.2] font-bold text-cocoa">
                    {study.label}
                  </h3>
                  <WebsiteStudy study={study} />
                </li>
              ))}
            </ul>
            <p className="mt-5 font-azeret text-sm leading-[1.4]">
              Illustrative layout progression — not original project
              screenshots.
            </p>
          </div>
        </Chapter>
        <Chapter id="website" title="website">
          <a
            href={websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="w-fit rounded-xl bg-sky px-4 py-2.5 font-azeret text-sm leading-[18px] font-bold text-cocoa underline-offset-4 outline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-white"
          >
            Visit the current website ↗
          </a>
        </Chapter>
        <Chapter id="thoughts" title="thoughts">
          <p className={bodyText}>
            Accessibility belongs in the starting point, not just the finishing
            touches. Next, explore keyboard navigation, readable contrast, and
            clearer feedback throughout the game journey.
          </p>
        </Chapter>
      </CaseStudyBody>
    </PageShell>
  )
}
