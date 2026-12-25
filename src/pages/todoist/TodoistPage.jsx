import PageShell from '@/components/PageShell'
import CaseStudyIndex from '@/components/case-study/CaseStudyIndex'
import { getProject } from '@/lib/site'
import usePageTitle from '@/lib/usePageTitle'
import CompetitorTable from './CompetitorTable'
import FinalDesignVideo from './FinalDesignVideo'
import LowFiGallery from './LowFiGallery'
import TeamGallery from './TeamGallery'
const project = getProject('todoist')
const facts = [
  { label: 'Role', value: 'Designer' },
  { label: 'Duration', value: 'Fall 2026' },
  { label: 'Tools', value: 'Figma & Figma Make' },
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
    title: 'the week view',
    body: 'One of my interviewees helped me see how certain components of the interface, specifically the week view, could be misleading, as the full week is not visible. My interviewee showed me that it’s not intuitive that there is a horizontal scroll.',
  },
  {
    title: 'undoing a completed task',
    body: "Another issue our team tested for was bringing a project task back after checking it off. Our user testing showed us that this was hard for users to accomplish unless they clicked undo fast enough. In Jakob Nielsen's 10 Usability Heuristics, #3 is about providing “emergency exits” for an unwanted action. If a user accidentally checks off a task that has not been completed, then there should be a solution that lasts longer than 10 seconds.",
  },
  {
    title: 'labels, filters, and priorities',
    body: 'Another issue we found during our user testing was understanding the difference between labels, filters, and priorities. We wanted to make sure it was clear to users that labels are custom attributes, filters are custom search queries, and priorities mark the importance of a task.',
  },
  {
    title: 'color and views',
    body: 'We got mixed reviews about the colors and the ability to differentiate between views. Many people believed the interface to be simple and intuitive, but some thought it was too bland or got overwhelmed looking at the customizations and filters. To tackle this, my team decided to add colors to the tasks themselves. These colors are meant to help differentiate tasks by project, priority, and deadline.',
  },
]
const competitorNotes = [
  'We compared Todoist with ClickUp, Google Tasks, Notion, Trello, and a physical list. Each teammate chose a different app and scored it on the features we thought people would use most on productivity apps.',
  'Where Todoist does well: organization, ease of use, and task details.',
  'Where it falls behind: calendar and goal tracking. It was the only tool to score red on calendar.',
  'Our takeaway: Todoist makes tasks easy to add, but gives less support for seeing and planning them over time.',
]
const designResponses = [
  {
    title: 'HMW #01 - Finding Tasks',
    body: 'To make it easier for the user to navigate Todoist, a getting-started tutorial helps them understand where everything is.',
  },
  {
    title: 'HMW #01 - Making Projects',
    body: 'Having videos to follow along while creating your own projects, tasks, etc., helps users get comfortable with Todoist.',
  },
]
const reflections = [
  {
    title: 'getting to know Todoist',
    body: 'Before starting this project, I was not familiar with Todoist at all. What helped me understand it was using it outside of the project. User interviews were integral to this project because they gave us a perspective we might have missed otherwise.',
  },
  {
    title: 'working with Figma Make',
    body: 'This project was also my first time working with Figma Make. Figma Make helped me translate my paper prototypes and low-fi screens into high-fi designs faster. It helped me learn where AI can be helpful and save time, so I can focus on making meaningful designs for the user.',
  },
  {
    title: 'design decision',
    body: 'One design decision I made was adding a mini-player to the tutorial page. In another class, we had to use Scratch for an assignment, and that inspired me to use one here because it’s helpful to reference and follow along with during multi-step actions. One other option was turning Todoist’s existing tutorial, which opens on a separate page and is full of videos with voiceovers, into a pop-up overlay without a mini-player. Another was placing GIFs on the page, so we combined that idea with the mini-player and used GIFs in the tutorials. This made me realize that interactive elements within the website itself, like clicking next and previous to see each tutorial step by step, help users immerse themselves in the app. It also helped me come up with an even simpler guide, the quick start guide, which gives users a basic understanding of the app without having to exit the website.',
  },
]
const finalDesignsUrl = 'https://www.figma.com/deck/0RUJXUMtkOGZ8aOQ16bIFW'
const questions = [
  {
    id: 'modify',
    label: 'HMW #01',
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
    label: 'HMW #02',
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
    label: 'HMW #03',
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
    <h2 className="font-figtree text-2xl leading-[1.32] font-black">
      {children}
    </h2>
  )
}
function Subheading({ children }) {
  return (
    <h3 className="font-azeret text-xl leading-[1.24] font-black text-lilac italic">
      {children}
    </h3>
  )
}
function Lead({ children }) {
  return (
    <p className="font-azeret text-base leading-[1.2] font-bold">{children}</p>
  )
}
const bodyText = 'font-azeret text-base leading-[21px] font-medium'
/** A list of short titled paragraphs. */
function TitledNotes({ notes }) {
  return (
    <div className="flex flex-col gap-[25px]">
      {notes.map(({ title, body }) => (
        <div key={title}>
          <h4 className="font-azeret text-base leading-[21px] font-bold">
            {title}
          </h4>
          <p className={`mt-2 ${bodyText}`}>{body}</p>
        </div>
      ))}
    </div>
  )
}
function Hero() {
  return (
    <header className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-5 py-14 lg:min-h-[794px] lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-0 lg:py-10 lg:pr-[17px] lg:pl-[90px]">
      <div className="flex flex-col items-center gap-[18px] text-center">
        <h1 className="font-azeret text-[36px] leading-[1.3] font-semibold sm:text-5xl">
          TODOIST WEBSITE REDESIGN
        </h1>
        <p className="rounded-xl bg-lilac px-[23px] py-[5px] font-azeret text-sm leading-[21px] font-bold text-[#31170c]">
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
      <ChapterHeading>overview</ChapterHeading>
      <div className="mt-7 rounded-xl bg-lilac px-3 pt-[7px] pb-[15px] font-azeret text-aubergine">
        <h3 className="text-xl leading-[21px] font-extrabold text-mauve italic">
          context
        </h3>
        <p className={`mt-[9px] ${bodyText}`}>
          Todoist is a productivity website that allows users to add tasks and
          dates, allowing them to categorize by priority and by project.
        </p>
      </div>
      <div className="mt-9">
        <Subheading>the problem</Subheading>
        <div className={`mt-4 flex flex-col gap-[21px] ${bodyText}`}>
          <p>
            However, Todoist struggles to consolidate information in a
            digestible way. This includes the visual formatting of tasks and
            aggregation of categories.
          </p>
          <p>
            Our team wanted to discover how we might redesign Todoist to create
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

      <div className="mt-5">
        <Subheading>competitor analysis</Subheading>
        <div className={`mt-[17px] flex flex-col gap-[21px] ${bodyText}`}>
          {competitorNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
        <div className="mt-7">
          <CompetitorTable />
        </div>
      </div>

      <div className="mt-[42px]">
        <Subheading>user survey &amp; user testing</Subheading>
        <div className="mt-[17px]">
          <Lead>among 43 survey responses, we noticed...</Lead>
        </div>
        <ul className="mt-[17px] grid gap-4 md:grid-cols-3">
          {surveyStats.map(({ stat, body }) => (
            <li
              key={stat}
              className="flex flex-col gap-1.5 rounded-xl bg-lilac p-[18px] md:pt-[30px] font-azeret text-sm leading-[1.4] text-aubergine md:min-h-[185px]"
            >
              <p className="text-base leading-[1.2] font-bold">{stat}</p>
              <p>{body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 mb-[30px]">
          <Lead>among 10 user testing participants, we noticed...</Lead>
        </div>
        <TitledNotes notes={testingFindings} />
      </div>

      <div className="mt-5">
        <Subheading>how might we questions</Subheading>
        <ul className="mt-[42px] grid gap-x-4 gap-y-8 font-azeret text-base leading-[1.2] md:grid-cols-3">
          {questions.map(({ id, label, body }) => (
            <li key={id} className="flex flex-col gap-4 text-center">
              <p className="rounded-xl bg-lilac py-0.5 text-aubergine">
                {label}
              </p>
              <p className="flex min-h-[130px] flex-1 items-center justify-center rounded-xl border border-lilac px-2.5 py-4">
                <span>{body}</span>
              </p>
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
      <div className="mt-[25px]">
        <LowFiGallery />
      </div>
      <p className={`mt-6 text-center ${bodyText}`}>
        I designed low-fidelity screens for a tutorial page to help users
        understand features. I took inspiration from the tutorials on Scratch, a
        block coding website, where you can follow along with a mini-player.
        This type of design is helpful for multi-step actions like creating
        projects and adding tasks and their details.
      </p>
    </section>
  )
}
function FinalDesign() {
  return (
    <section id="final-design" className="scroll-mt-8">
      <ChapterHeading>final design</ChapterHeading>

      <div className="mt-[35px]">
        <Subheading>tutorial + quick start guide</Subheading>
        <p className={`mt-[5px] ${bodyText}`}>
          From our user research, we learned that users struggled to understand
          filters, priorities, and where certain tasks were. The tutorial and
          quick start guide help users learn how Todoist works and get them up
          and running without leaving the website.
        </p>
        <div className="mx-auto mt-[22px] max-w-[602px]">
          <FinalDesignVideo />
        </div>
        <ul className="mt-8 grid gap-4 font-azeret text-sm text-aubergine sm:mt-[61px] sm:grid-cols-2">
          {designResponses.map(({ title, body }) => (
            <li key={title} className="min-h-[94px] rounded-xl bg-lilac p-3">
              <h4 className="leading-[17px] font-bold">{title}</h4>
              <p className="mt-[5px] leading-[19px]">{body}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-[34px]">
        <Subheading>what my team designed</Subheading>
        <p className={`mt-[5px] mb-[22px] ${bodyText}`}>
          While I designed the tutorial and quick start guide, my teammates
          redesigned Todoist’s main pages based on our research.
        </p>
        <TeamGallery />
      </div>
    </section>
  )
}
function Closing() {
  return (
    <section id="closing" className="scroll-mt-8">
      <ChapterHeading>closing</ChapterHeading>
      <div className="mt-[35px] rounded-xl bg-lilac px-3 py-2.5 font-azeret text-xl leading-[1.32] font-extrabold text-aubergine">
        <h3 className="leading-[21px] text-mauve italic">final designs</h3>
        <p className="mt-[9px]">
          <a
            href={finalDesignsUrl}
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-mauve"
          >
            Check out our final designs from our last checkpoint!
          </a>
        </p>
        <p>
          I created a quick start guide and a tutorial page to help users
          navigate task organization, filters, and other parts of Todoist.
        </p>
      </div>
      <div className="mt-6">
        <Subheading>what’s next</Subheading>
        <p className={`mt-5 ${bodyText}`}>
          Our next step would be to conduct another round of user testing with
          our new designs. We want to see whether tasks and projects are easier
          to navigate, whether the organization system is more digestible to new
          users, and whether users feel less confused while using Todoist.
        </p>
      </div>
      <div className="mt-6">
        <Subheading>reflection</Subheading>
        <div className="mt-[22px]">
          <TitledNotes notes={reflections} />
        </div>
      </div>
    </section>
  )
}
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
          <div className="flex min-w-0 flex-1 flex-col gap-[66px] px-5 pt-6 pb-32 sm:px-10 lg:pr-11 lg:pl-[46px]">
            <Overview />
            <Research />
            <Process />
            <FinalDesign />
            <Closing />
          </div>
        </div>
      </div>
    </PageShell>
  )
}
