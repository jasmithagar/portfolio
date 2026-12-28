import PageShell from '@/components/PageShell'
import {
  Callout,
  CaseStudyBody,
  CaseStudyHero,
  Chapter,
  DesignQuestions,
  Lead,
  ResponseCards,
  Subsection,
  TitledNotes,
  bodyText,
} from '@/components/case-study/CaseStudyParts'
import TabbedFigures from '@/components/case-study/TabbedFigures'
import { getProject } from '@/lib/site'
import usePageTitle from '@/lib/usePageTitle'
import CompetitorTable from './CompetitorTable'
import FinalDesignVideo from './FinalDesignVideo'
import TeamGallery from './TeamGallery'
import { asset } from '@/lib/asset'
const project = getProject('todoist')
const facts = [
  { label: 'Role', value: 'Designer' },
  { label: 'Duration', value: 'Fall 2026' },
  { label: 'Tools', value: 'Figma, Figma Make' },
  { label: 'Organization', value: 'Design Innovation Illinois' },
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
const lowFis = [
  {
    id: 'low-fi-1',
    label: 'low-fi #1',
    src: asset('/images/todoist/low-fi-1.png'),
    alt: 'Low-fi of a Todoist project with the Help & Resources menu open, listing Tutorials, Templates, Keyboard Shortcuts, Help Center and YouTube Videos',
    width: 1439,
    height: 1024,
  },
  {
    id: 'low-fi-2',
    label: 'low-fi #2',
    src: asset('/images/todoist/low-fi-2.png'),
    alt: 'Low-fi of the Tutorials window, open on the Understand Your Workspace lesson with a video and a miniplayer button',
    width: 1439,
    height: 1024,
  },
  {
    id: 'low-fi-3',
    label: 'low-fi #3',
    src: asset('/images/todoist/low-fi-3.png'),
    alt: 'Low-fi of a Todoist project with the tutorial video playing in a miniplayer in the bottom corner',
    width: 1439,
    height: 1024,
  },
]

const beforeScreens = [
  {
    label: 'Help menu',
    src: asset('/images/todoist/before-help-menu.webp'),
    alt: 'The original Todoist help menu, with Getting started guide marked as a link that leaves the website',
  },
  {
    label: 'Getting started guide, outside the website',
    src: asset('/images/todoist/before-getting-started.webp'),
    alt: 'The Get started with Todoist article in Todoist’s separate help center',
  },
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
const designDecision = [
  {
    title: 'design decision',
    body: 'One design decision I made was adding a mini-player to the tutorial page. In another class, we had to use Scratch for an assignment, and that inspired me to use one here because it’s helpful to reference and follow along with during multi-step actions. One other option was turning Todoist’s existing tutorial, which opens on a separate page and is full of videos with voiceovers, into a pop-up overlay without a mini-player. Another was placing GIFs on the page, so we combined that idea with the mini-player and used GIFs in the tutorials. This made me realize that interactive elements within the website itself, like clicking next and previous to see each tutorial step by step, help users immerse themselves in the app. It also helped me come up with an even simpler guide, the quick start guide, which gives users a basic understanding of the app without having to exit the website.',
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
]
const finalDesignsUrl = 'https://www.figma.com/deck/0RUJXUMtkOGZ8aOQ16bIFW'
const questions = [
  <>
    how might we make{' '}
    <b>
      modifying <u>tasks</u>
    </b>{' '}
    easier to navigate?
  </>,
  <>
    how might we{' '}
    <b>
      organize a view of multiple <u>tasks</u>
    </b>{' '}
    in a digestible format?
  </>,
  <>
    how might we make different{' '}
    <b>
      <u>task</u> labels
    </b>{' '}
    more identifiable?
  </>,
]
function Overview() {
  return (
    <Chapter id="overview" title="overview">
      <p className={bodyText}>
        I worked on this redesign as part of a team of five in Design Innovation
        Illinois, a student organization at UIUC.
      </p>
      <Callout title="context">
        <p>
          Todoist is a productivity website that allows users to add tasks and
          dates, allowing them to categorize tasks by priority and by project.
        </p>
      </Callout>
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
      <p className="font-azeret text-xs leading-[1.3]">
        This is a student concept project and is not affiliated with or endorsed
        by Todoist.
      </p>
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
              className="flex flex-col gap-1.5 rounded-xl bg-sky p-[18px] font-azeret text-sm leading-[1.4] text-navy"
            >
              <p className="text-base leading-[1.2] font-bold">{stat}</p>
              <p>{body}</p>
            </li>
          ))}
        </ul>
        <Lead>among 10 user testing participants, we noticed...</Lead>
        <TitledNotes notes={testingFindings} />
      </Subsection>

      <Subsection title="how might we?">
        <DesignQuestions questions={questions} />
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
          understand features. I took inspiration from the tutorials on Scratch,
          a block coding website, where you can follow along with a mini-player.
          This type of design is helpful for multi-step actions like creating
          projects and adding tasks and their details.
        </p>
        <TabbedFigures label="Low-fi designs" figures={lowFis} />
      </div>
    </Chapter>
  )
}
function StageLabel({ children }) {
  return (
    <p className="font-azeret text-xs leading-[14px] font-bold text-sky uppercase">
      {children}
    </p>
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
        <ul className="grid gap-x-4 gap-y-8 sm:grid-cols-2">
          {beforeScreens.map(({ label, src, alt }) => (
            <li key={label}>
              <figure className="flex flex-col gap-3.5 text-center font-azeret font-bold">
                <StageLabel>before</StageLabel>
                <img
                  src={src}
                  alt={alt}
                  width={1400}
                  height={933}
                  loading="lazy"
                  className="h-auto w-full rounded-xl"
                />
                <figcaption className="text-[13px] leading-4">
                  {label}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className={bodyText}>
          Before, the getting started guide in the help menu opened a page
          outside the website. My design still links to that page, since it has
          more information, but adds another guide inside the website itself.
        </p>
        <div className="flex flex-col gap-3.5 text-center">
          <StageLabel>after</StageLabel>
          <div className="mx-auto w-full max-w-[602px]">
            <FinalDesignVideo />
          </div>
        </div>
        <ResponseCards cards={designResponses} columns={2} />
        <TitledNotes notes={designDecision} />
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
      <Callout title="final designs">
        <p className="font-bold">
          <a
            href={finalDesignsUrl}
            target="_blank"
            rel="noreferrer"
            className="underline hover:no-underline"
          >
            Check out our final designs from our last checkpoint!
          </a>
        </p>
        <p>
          I created a quick start guide and a tutorial page to help users
          navigate task organization, filters, and other parts of Todoist.
        </p>
      </Callout>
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
      <CaseStudyHero
        title="TODOIST WEBSITE REDESIGN"
        keyword="UX DESIGN"
        subtitle="Making Todoist easier to learn and organize"
        facts={facts}
        factsClass="w-[285px]"
        factsColumns="grid-cols-[135px_1fr]"
        className="lg:min-h-[613px] lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-4 lg:pr-24 lg:pl-[clamp(20px,12vw,155px)]"
      >
        <img
          src={asset('/images/todoist/tutorial-laptop.png')}
          alt="Laptop showing the redesigned Todoist tutorials window, open on the Understand Your Workspace lesson"
          width={1658}
          height={1017}
          className="mx-auto h-auto w-full max-w-[673px] lg:translate-y-3.5"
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
