import PageShell from '@/components/PageShell'
import CaseStudyIndex from '@/components/case-study/CaseStudyIndex'
import { getProject } from '@/lib/site'
import usePageTitle from '@/lib/usePageTitle'
import CompetitorTable from './CompetitorTable'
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
    title: 'Completed tasks were hard to recover.',
    body: 'Undo disappears after about 10 seconds.',
    quote: 'I easily could have missed that.',
  },
  {
    title: 'Upcoming didn’t show the full week.',
    body: 'Testers had to scroll sideways and lost their project colors.',
    quote: 'I wish it still showed the colors.',
  },
  {
    title: 'Filters and priorities were confusing.',
    body: 'Filters felt overwhelming, and priority levels were hard to tell apart.',
  },
  {
    title: 'Some features needed explaining.',
    body: 'Ramble confused people or was ignored, and one tester wanted an in-depth introduction to all features.',
  },
]
const questions = [
  {
    id: 'modify',
    body: (
      <>
        How might we make{' '}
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
        How might we{' '}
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
        How might we make different{' '}
        <b>
          <u>task</u> labels
        </b>{' '}
        more identifiable?
      </>
    ),
  },
]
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
      <h2 className="font-azeret text-2xl leading-[1.32] font-black tracking-[-0.02em]">
        research
      </h2>

      <div className="mt-7">
        <Subheading>competitor analysis</Subheading>
        <div className="mt-4 lg:mt-0">
          <CompetitorTable />
        </div>
      </div>

      <div className="mt-10">
        <Subheading>user survey &amp; user testing</Subheading>
        <div className="mt-[29px]">
          <Lead>Among 43 survey responses, we noticed...</Lead>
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
          <Lead>Among 10 user tests, we noticed...</Lead>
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
// The Figma frame also has "process" and "reflection" headings. They are left
// out until there is content to put under them.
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
          </div>
        </div>
      </div>
    </PageShell>
  )
}
