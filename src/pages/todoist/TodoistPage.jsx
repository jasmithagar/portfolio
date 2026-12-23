import PageShell from '@/components/PageShell'
import CaseStudyIndex from '@/components/case-study/CaseStudyIndex'
import { getProject } from '@/lib/site'
import usePageTitle from '@/lib/usePageTitle'
import CompetitorTable from './CompetitorTable'
import LowFiGallery from './LowFiGallery'
const project = getProject('todoist')
const facts = [
  { label: 'Role', value: 'Designer' },
  { label: 'Duration', value: 'Spring 2026' },
  { label: 'Tools', value: 'Figma, user research, prototyping' },
  {
    label: 'Team',
    value: 'Megan Tran, Julia Vogrich, Suyi Jiang, Maddie Moore',
  },
]
const surveyStats = [
  {
    stat: '58%',
    body: (
      <>
        of users <b>favorite</b> aspects are <b>visual organization methods</b>{' '}
        (e.g. color coding, filtering, and timeblocking)
      </>
    ),
  },
  {
    stat: '35%',
    body: (
      <>
        of users <b>disliked</b> the amount of <b>time</b> and customization{' '}
        <b>required</b> to make their tasks organized
      </>
    ),
  },
  {
    stat: '16%',
    body: (
      <>
        of users <b>disliked</b> the <b>required</b> usage of{' '}
        <b>multiple platforms</b> to organize and access accurate information
      </>
    ),
  },
]
const testingFindings = [
  {
    title: 'completed tasks were hard to recover.',
    body: 'Undo disappears after about 10 seconds.',
    quote: 'I easily could have missed that.',
  },
  {
    title: 'upcoming didn’t show the full week.',
    body: 'Testers had to scroll sideways and lost their project colors.',
    quote: 'I wish it still showed the colors.',
  },
  {
    title: 'filters and priorities were confusing.',
    body: 'Filters felt overwhelming, and priority levels were hard to tell apart.',
  },
  {
    title: 'some features needed explaining.',
    body: 'Ramble confused people or was ignored, and one tester wanted an in-depth introduction to all features.',
  },
]
const competitorNotes = [
  'We compared Todoist with ClickUp, Google Tasks, Notion, Trello and a physical list. Each teammate chose a different app and scored it on the features we thought people would use most on productivity apps.',
  'Where Todoist does well: organization, ease of use and task details.',
  'Where it falls behind: calendar and goal tracking. It was the only tool to score red on calendar.',
  'Our takeaway: Todoist makes tasks easy to add, but gives less support for seeing and planning them over time.',
]
const designResponses = [
  {
    title: 'HMW 01 - Finding Tasks',
    body: 'To make it easier for the user to navigate Todoist, a getting started tutorial helps them understand where everything is.',
  },
  {
    title: 'HMW 02 - Making Projects',
    body: 'Having videos to follow along while creating your own projects, tasks, etc., helps users get comfortable with Todoist.',
  },
]
const questions = [
  {
    id: 'modify',
    body: (
      <>
        how might we make{' '}
        <b>
          modifying <u>tasks</u>
        </b>{' '}
        easier to navigate?
      </>
    ),
  },
  {
    id: 'view',
    body: (
      <>
        how might we{' '}
        <b>
          organize a view of multiple <u>tasks</u>
        </b>{' '}
        in a digestible format?
      </>
    ),
  },
  {
    id: 'labels',
    body: (
      <>
        how might we make different{' '}
        <b>
          <u>task</u> labels
        </b>{' '}
        more identifiable?
      </>
    ),
  },
]
function ChapterHeading({ children }) {
  return (
    <h2 className="font-azeret text-2xl leading-[1.32] font-black tracking-[-0.02em]">
      {children}
    </h2>
  )
}
function Subheading({ children, className = 'text-lilac' }) {
  return (
    <h3
      className={`font-azeret text-xl leading-[1.24] font-black italic ${className}`}
    >
      {children}
    </h3>
  )
}
function Lead({ children }) {
  return (
    <p className="font-azeret text-base leading-[1.2] font-bold tracking-[-0.022em]">
      {children}
    </p>
  )
}
function Hero() {
  return (
    <header className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-5 py-14 lg:min-h-[794px] lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-0 lg:py-10 lg:pr-[17px] lg:pl-[90px]">
      <div className="flex flex-col items-center gap-[18px] text-center">
        <h1 className="font-azeret text-[40px] leading-[1.3] font-semibold sm:text-5xl">
          TODOIST
        </h1>
        <p className="rounded-xl bg-lilac px-[23px] py-[5px] font-anon text-base leading-[21px] font-bold text-[#31170c]">
          UX/PRODUCT DESIGN
        </p>
        <dl className="flex w-60 flex-col gap-[13px] font-azeret leading-[1.3] uppercase">
          {facts.map((fact) => (
            <div key={fact.label} className="grid grid-cols-2 items-center">
              <dt className="text-base leading-[1.3] font-bold">
                {fact.label}
              </dt>
              <dd className="text-xs leading-[1.3]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <img
        src="/images/todoist/tutorial-laptop.png"
        alt="Laptop showing the redesigned Todoist tutorials window, open on the Understand Your Workspace lesson"
        width={1952}
        height={1238}
        className="mx-auto h-auto w-full max-w-[830px]"
      />
    </header>
  )
}
function Overview() {
  return (
    <section id="overview" className="scroll-mt-8">
      <h2 className="font-figtree text-2xl leading-[1.32] font-black">
        overview
      </h2>
      <div className="mt-7 max-w-[857px] rounded-[11px] bg-lilac px-3 pt-[7px] pb-[15px] font-azeret text-aubergine">
        <h3 className="text-xl leading-[21px] font-extrabold text-mauve italic">
          context
        </h3>
        <p className="mt-[9px] text-base leading-[21px] font-medium">
          Todoist is a productivity website that allows users to add tasks and
          dates, allowing them to categorize by priority and by project.
        </p>
      </div>
      <div className="mt-9 max-w-[883px] sm:pl-1.5">
        <Subheading className="text-white">the problem</Subheading>
        <div className="mt-4 flex flex-col gap-[21px] font-azeret text-base leading-[21px] font-medium">
          <p>
            However, Todoist struggles to consolidate information in a
            digestible way. This includes the visual formatting of tasks and
            aggregation of categories.
          </p>
          <p>
            Our team wanted to discover how might we redesign Todoist to create
            a more intuitive experience for users.
          </p>
        </div>
      </div>
    </section>
  )
}
function Research() {
  return (
    <section id="research" className="scroll-mt-8">
      <ChapterHeading>research</ChapterHeading>

      <div className="mt-7">
        <Subheading>competitor analysis</Subheading>
        <div className="mt-6 flex max-w-[871px] flex-col gap-4 font-anon text-base leading-[1.15]">
          {competitorNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
        <div className="mt-8 lg:-ml-[21px]">
          <CompetitorTable />
        </div>
      </div>

      <div className="mt-10">
        <Subheading>user survey &amp; user testing</Subheading>
        <div className="mt-[29px]">
          <Lead>among 43 survey responses, we noticed...</Lead>
        </div>
        <ul className="mt-[26px] grid gap-5 md:grid-cols-3 lg:pr-[30px] lg:pl-[68px] xl:gap-[60px]">
          {surveyStats.map(({ stat, body }) => (
            <li
              key={stat}
              className="flex flex-col justify-center gap-1.5 rounded-[25px] bg-lilac p-[17px] font-inter text-base leading-[1.4] tracking-[-0.01em] text-aubergine md:min-h-[185px]"
            >
              <p className="leading-[1.2] font-bold">{stat}</p>
              <p>{body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14">
          <Lead>among 10 user tests, we noticed...</Lead>
        </div>
        <div className="mt-[18px] max-w-[883px] rounded-xl bg-ink p-5 lg:-ml-[9px]">
          <ul className="list-disc pl-6 font-azeret text-base leading-[1.3] max-sm:space-y-3">
            {testingFindings.map(({ title, body, quote }) => (
              <li key={title}>
                <b>{title}</b> {body}
                {quote ? <i> “{quote}”</i> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-11">
        <Subheading>how might we’s</Subheading>
        <ul className="mt-[38px] grid gap-5 md:grid-cols-3 lg:pr-10 lg:pl-[42px] xl:gap-20">
          {questions.map(({ id, body }) => (
            <li
              key={id}
              className="flex min-h-[130px] items-center justify-center rounded-xl border border-lilac px-1.5 py-4 text-center font-azeret text-base leading-[1.2] tracking-[-0.02em]"
            >
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
function Process() {
  return (
    <section id="process" className="scroll-mt-8">
      <ChapterHeading>process</ChapterHeading>
      <p className="mt-2 max-w-[862px] font-anon text-base leading-[1.3] font-bold sm:pl-2">
        Designed low-fidelity designs for a tutorial and quick start guide to
        help users understand features.
      </p>
      <LowFiGallery />
    </section>
  )
}
function FinalDesign() {
  return (
    <section id="final-design" className="scroll-mt-8">
      <ChapterHeading>final design</ChapterHeading>
      <div className="mx-auto mt-8 max-w-[836px]">
        <p className="mx-auto flex min-h-14 w-full max-w-[389px] items-center justify-around rounded-[25px] bg-lilac px-4 font-figtree text-base font-bold text-aubergine">
          <span>tutorial</span>
          <span>+</span>
          <span>quick start guide</span>
        </p>
        <div className="mx-auto mt-[22px] max-w-[789px] font-figtree text-lilac">
          <p className="text-xs leading-4 font-extrabold">MY WORK !</p>
          <h3 className="mt-[5px] text-2xl leading-[1.3] font-extrabold text-white sm:text-[28px]">
            Help Users Know How To Navigate The App
          </h3>
          <p className="mt-[5px] text-base leading-[21px]">
            From our user research, we learned that users struggled to
            understand filters and priorities, where certain tasks were, and
            what Ramble was. The tutorial and quick start guide help users know
            how Todoist works and get them running while they are still in the
            website.
          </p>
        </div>
        <img
          src="/images/todoist/quick-start-laptop.png"
          alt="Laptop showing the redesigned Todoist help menu, with Quick Start highlighted above Tutorials and Templates"
          width={1975}
          height={1210}
          loading="lazy"
          className="mx-auto mt-6 h-auto w-full max-w-[658px]"
        />
        <ul className="mt-7 grid gap-[9px] font-figtree text-aubergine sm:grid-cols-2">
          {designResponses.map(({ title, body }) => (
            <li key={title} className="min-h-[94px] rounded-xl bg-lilac p-3">
              <h4 className="text-[13px] leading-[17px] font-extrabold">
                {title}
              </h4>
              <p className="mt-[5px] text-sm leading-[19px]">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
// The Figma frame also has a "reflection" heading. It is left out until there
// is content to put under it.
export default function TodoistPage() {
  usePageTitle(project.title)
  return (
    <PageShell background="bg-aubergine" navBackground="bg-aubergine-soft">
      <div className="text-white">
        <Hero />
        <div className="mx-auto flex w-full max-w-[1280px]">
          <aside className="hidden w-[327px] shrink-0 pt-6 pl-12 lg:block">
            <CaseStudyIndex
              sections={project.sections}
              tone="dark"
              className="top-6"
            />
          </aside>
          <div className="flex min-w-0 flex-1 flex-col gap-[72px] px-5 pt-6 pb-24 sm:px-10 lg:pr-[18px] lg:pl-[38px]">
            <Overview />
            <Research />
            <Process />
            <FinalDesign />
          </div>
        </div>
      </div>
    </PageShell>
  )
}
