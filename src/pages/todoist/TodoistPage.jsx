import PageShell from '@/components/PageShell'
import {
  CaseStudyBody,
  CaseStudyHero,
  Chapter,
  Lead,
  Subsection,
  TitledNotes,
  bodyText,
} from '@/components/case-study/CaseStudyParts'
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
  { label: 'Tools', value: 'Figma, Figma Make' },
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
        of users’ <b>favorite</b> aspects are <b>visual organization methods</b>{' '}
        (e.g., color coding, filtering, and time blocking)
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
    body: 'Another issue our team tested for was bringing a project task back after checking it off. Our user testing showed us that this was hard for users to accomplish unless they clicked undo fast enough. In Jakob Nielsen’s 10 Usability Heuristics, #3 is about providing “emergency exits” for an unwanted action. If a user accidentally checks off a task that has not been completed, then there should be a solution that lasts longer than 10 seconds.',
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
function Overview() {
  return (
    <Chapter id="overview" title="overview">
      <div className="rounded-xl bg-sky px-3 pt-2.5 pb-3.5 font-azeret text-cocoa">
        <h3 className="text-xl leading-[21px] font-extrabold text-navy italic">
          context
        </h3>
        <p className={`mt-[9px] ${bodyText}`}>
          Todoist is a productivity website that allows users to add tasks and
          dates, allowing them to categorize tasks by priority and by project.
        </p>
      </div>
      <Subsection title="the problem">
        <p className={bodyText}>
          However, Todoist struggles to consolidate information in a digestible
          way. This includes the visual formatting of tasks and aggregation of
          categories.
        </p>
        <p className={bodyText}>
          Our team wanted to discover how we might redesign Todoist to create a
          more intuitive experience for users.
        </p>
      </Subsection>
    </Chapter>
  )
}
function Research() {
  return (
    <Chapter id="research" title="research">
      <Subsection title="competitor analysis">
        {competitorNotes.map((note) => (
          <p key={note} className={bodyText}>
            {note}
          </p>
        ))}
        <CompetitorTable />
      </Subsection>

      <Subsection title="user survey &amp; user testing">
        <Lead>among 43 survey responses, we noticed...</Lead>
        <ul className="grid gap-4 md:grid-cols-3">
          {surveyStats.map(({ stat, body }) => (
            <li
              key={stat}
              className="flex flex-col gap-1.5 rounded-xl bg-sky p-[18px] font-azeret text-sm leading-[1.4] text-cocoa"
            >
              <p className="text-base leading-[1.2] font-bold">{stat}</p>
              <p>{body}</p>
            </li>
          ))}
        </ul>
        <Lead>among 10 user testing participants, we noticed...</Lead>
        <TitledNotes notes={testingFindings} />
      </Subsection>

      <Subsection title="how might we questions">
        <ul className="grid gap-x-4 gap-y-8 font-azeret text-base leading-[1.2] md:grid-cols-3">
          {questions.map(({ id, label, body }) => (
            <li key={id} className="flex flex-col gap-4 text-center">
              <p className="rounded-xl bg-sky py-0.5 text-cocoa">{label}</p>
              <p className="flex min-h-[100px] flex-1 items-center justify-center rounded-xl border border-sky px-4 py-5">
                <span>{body}</span>
              </p>
            </li>
          ))}
        </ul>
      </Subsection>
    </Chapter>
  )
}
function Process() {
  return (
    <Chapter id="process" title="process">
      <div className="flex flex-col gap-5">
        <p className={bodyText}>
          I designed low-fidelity screens for a tutorial page to help users
          understand features. I took inspiration from the tutorials on
          Scratch, a block coding website, where you can follow along with a
          mini-player. This type of design is helpful for multi-step actions
          like creating projects and adding tasks and their details.
        </p>
        <LowFiGallery />
      </div>
    </Chapter>
  )
}
function FinalDesign() {
  return (
    <Chapter id="final-design" title="final design">
      <Subsection title="tutorial + quick start guide">
        <p className={bodyText}>
          From our user research, we learned that users struggled to understand
          filters, priorities, and where certain tasks were. The tutorial and
          quick start guide help users learn how Todoist works and get them up
          and running without leaving the website.
        </p>
        <div className="mx-auto w-full max-w-[602px]">
          <FinalDesignVideo />
        </div>
        <ul className="grid gap-4 font-azeret text-sm text-cocoa sm:grid-cols-2">
          {designResponses.map(({ title, body }) => (
            <li key={title} className="rounded-xl bg-sky p-3.5">
              <h4 className="leading-[17px] font-bold text-navy">{title}</h4>
              <p className="mt-1.5 leading-[19px]">{body}</p>
            </li>
          ))}
        </ul>
      </Subsection>

      <Subsection title="what my team designed">
        <p className={bodyText}>
          While I designed the tutorial and quick start guide, my teammates
          redesigned Todoist’s main pages based on our research.
        </p>
        <TeamGallery />
      </Subsection>
    </Chapter>
  )
}
function Closing() {
  return (
    <Chapter id="closing" title="closing">
      <div className="rounded-xl bg-sky px-3 pt-2.5 pb-3.5 font-azeret text-cocoa">
        <h3 className="text-xl leading-[21px] font-extrabold text-navy italic">
          final designs
        </h3>
        <p className="mt-[9px] text-base leading-[21px] font-bold">
          <a
            href={finalDesignsUrl}
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-navy"
          >
            Check out our final designs from our last checkpoint!
          </a>
        </p>
        <p className={bodyText}>
          I created a quick start guide and a tutorial page to help users
          navigate task organization, filters, and other parts of Todoist.
        </p>
      </div>
      <Subsection title="reflection">
        <TitledNotes notes={reflections} />
      </Subsection>
      <Subsection title="what’s next">
        <p className={bodyText}>
          Our next step would be to conduct another round of user testing with
          our new designs. We want to see whether tasks and projects are easier
          to navigate, whether the organization system is more digestible to new
          users, and whether users feel less confused while using Todoist.
        </p>
      </Subsection>
    </Chapter>
  )
}
export default function TodoistPage() {
  usePageTitle(project.title)
  return (
    <PageShell background="bg-black">
      <div className="h-7 bg-[#0c0e18]" />
      <CaseStudyHero
        title="TODOIST WEBSITE REDESIGN"
        keyword="UX/PRODUCT DESIGN"
        keywordClass="px-[19px]"
        facts={facts}
        className="lg:min-h-[641px] lg:grid-cols-[340px_minmax(0,1fr)] lg:pr-[17px] lg:pl-[90px]"
      >
        <img
          src="/images/todoist/tutorial-laptop.png"
          alt="Laptop showing the redesigned Todoist tutorials window, open on the Understand Your Workspace lesson"
          width={1658}
          height={1017}
          className="mx-auto h-auto w-full max-w-[830px] lg:translate-y-[17px]"
        />
      </CaseStudyHero>
      <CaseStudyBody sections={project.sections}>
        <Overview />
        <Research />
        <Process />
        <FinalDesign />
        <Closing />
      </CaseStudyBody>
    </PageShell>
  )
}
