import PageShell from '@/components/PageShell'
import {
  Callout,
  Cards,
  CaseStudyBody,
  CaseStudyHero,
  Chapter,
  Subsection,
  TitledNotes,
  WebsiteLink,
  bodyText,
} from '@/components/case-study/CaseStudyParts'
import ScreenPanel from '@/components/case-study/ScreenPanel'
import { getProject } from '@/lib/site'
import usePageTitle from '@/lib/usePageTitle'
import { asset } from '@/lib/asset'

const project = getProject('equal-games')
const websiteUrl = 'https://gooddesignforall.com/a11y_new/#/'
const gameScreenAspect = '414/235'

const facts = [
  { label: 'Role', value: 'Front-end developer' },
  { label: 'Duration', value: 'Jan 2026 – now' },
  { label: 'Tools', value: 'React, JavaScript, HTML, CSS, ChatGPT' },
  { label: 'Team', value: 'Equal Games' },
]

const img = (name) => asset(`/images/equal-games/${name}.webp`)

const lowVisionScreens = [
  {
    src: img('low-vision-old'),
    alt: 'Instructions for Low Vision, Round 1 of 4, on a plain white card',
    label: 'old version · Low Vision',
  },
  {
    src: img('low-vision-new'),
    alt: 'Instructions for Dimmed Details, Round 1 of 4, beside an illustration of a person popping a circle',
    label: 'new version · Dimmed Details',
  },
]

const newVersionScreens = [
  {
    src: img('who-it-helps'),
    alt: 'Universally Designing For Low Vision, with permanent, temporary and situational examples',
    label: 'who it helps',
  },
  {
    src: img('at-a-glance'),
    alt: 'Low Vision at a Glance, with pictures that show how low vision can look',
    label: 'low vision at a glance',
  },
  {
    src: img('accessibility-tips'),
    alt: 'List of guidelines for making web pages easier to see',
    label: 'accessibility tips',
  },
  {
    src: img('gameplay'),
    alt: 'Round 1 of Dimmed Details being played, with balloons on the screen',
    label: 'playing round 1',
  },
]

const dyslexiaScreens = [
  {
    src: img('dyslexia-old-round-1'),
    alt: 'Round 1 of the old dyslexia game, with words on colored balls',
    label: 'old version · Dyslexia, Round 1',
  },
  {
    src: img('dyslexia-new-round-1'),
    alt: 'Round 1 of Scrambled Script, with words on balls',
    label: 'new version · Scrambled Script, Round 1',
  },
  {
    src: img('dyslexia-old-round-2'),
    alt: 'Round 2 of the old dyslexia game, with swapped letters in the words',
    label: 'old version · Dyslexia, Round 2',
  },
  {
    src: img('dyslexia-new-round-2'),
    alt: 'Round 2 of Scrambled Script, with swapped letters in the words',
    label: 'new version · Scrambled Script, Round 2',
  },
]

const workflow = [
  {
    title: 'Design',
    body: 'Figma usually takes the most time, as the team discusses design features and new changes.',
  },
  {
    title: 'Code',
    body: 'I code the Figma screens for the website, then share the link with the team.',
  },
  {
    title: 'Review',
    body: 'The team looks through the link and usually finds small changes for me to make.',
  },
]

const reflections = [
  {
    title: 'starting out',
    body: 'When I first started the project, I was very overwhelmed, as I was the only undergraduate on a coding team of three at the time. The other two members were PhD students who also had their own research projects. This was also my first time working with such a big React project. Making small changes and understanding how React works helped.',
  },
]

const teamLessons = [
  {
    title: 'working on a coding team',
    body: 'I learned how to work on a coding team. I had been part of teams in design roles, but not in a coding role. I had also worked on coding projects from scratch, but I had never joined a team with such a large existing codebase.',
  },
  {
    title: 'taking criticism and organizing tasks',
    body: 'I learned how to take criticism and organize tasks. When a game is in its finishing stages, I email my professor back and forth between weekly meetings and keep a list of the tasks I need to complete in my notes app.',
  },
]

const taskList = [
  {
    src: img('task-list'),
    alt: 'Note that says: update simulate to demonstrate in rounds 2, 3, 4; auditory; scoreboard arrow; instructions update; learn more',
    label: 'My task list when a game is almost finished',
  },
]

const accessibilityLessons = [
  {
    title: 'web accessibility',
    body: 'And of course, I learned helpful web accessibility tips, like making sure users have many options to customize their page.',
  },
]

function Games() {
  return (
    <Chapter id="games" title="games">
      <Subsection title="low vision">
        <p className={bodyText}>
          In the first round of the low vision game, players have 30 seconds to
          pop as many balloons of the right color as they can. The old and new
          versions share the same concept, with different designs.
        </p>
        <ScreenPanel screens={lowVisionScreens} aspect={gameScreenAspect} />
      </Subsection>

      <Subsection title="what’s different in the new version">
        <p className={bodyText}>
          The old version just starts the game. The new version has more
          information about the disability, along with tips to improve
          accessibility for web pages.
        </p>
        <ScreenPanel screens={newVersionScreens} aspect={gameScreenAspect} />
      </Subsection>

      <Subsection title="dyslexia">
        <p className={bodyText}>
          Players have 30 seconds to pop the ball with the word they are told,
          and popping a wrong word raises the computer’s score. In Round 2,
          letters in the words are swapped, so “bird” appears as “pirq”.
        </p>
        <ScreenPanel screens={dyslexiaScreens} aspect={gameScreenAspect} />
      </Subsection>

      <Subsection title="K-8">
        <p className={bodyText}>
          Equal Games also has a K-8 part of the website. It looks the same as
          the usual pages, but since it is for kids, it has a video and a game
          instead of “Learn More”. The video team animates the videos.
        </p>
      </Subsection>

      <WebsiteLink href={websiteUrl}>
        Visit the website (in progress) ↗
      </WebsiteLink>
    </Chapter>
  )
}

function Process() {
  return (
    <Chapter id="process" title="process">
      <Subsection title="the team">
        <p className={bodyText}>
          Equal Games has three teams (Figma, code, and video), along with our
          professor.
        </p>
      </Subsection>
      <Subsection title="my work">
        <p className={bodyText}>
          I develop the website’s screens according to the team’s Figma designs,
          as one of four members on the coding team. I have worked on two of the
          games: low vision and dyslexia.
        </p>
      </Subsection>
      <Subsection title="from Figma to code">
        <p className={bodyText}>
          We meet every week to discuss updates, issues, and changes.
        </p>
        <Cards cards={workflow} />
      </Subsection>
    </Chapter>
  )
}

function Closing() {
  return (
    <Chapter id="closing" title="closing">
      <Subsection title="reflection">
        <TitledNotes notes={reflections} />
      </Subsection>
      <Subsection title="what I learned">
        <TitledNotes notes={teamLessons} />
        <ScreenPanel
          screens={taskList}
          aspect="1040/980"
          columns={1}
          className="max-w-[438px]"
        />
        <TitledNotes notes={accessibilityLessons} />
      </Subsection>
      <Subsection title="what’s next">
        <p className={bodyText}>
          The new website is not finished yet, as not all the parts have been
          coded. The next step is to code the remaining parts.
        </p>
      </Subsection>
    </Chapter>
  )
}

export default function EqualGamesPage() {
  usePageTitle(project.title)
  return (
    <PageShell background="bg-black">
      <CaseStudyHero
        title="EQUAL GAMES"
        keyword="FRONT-END DEVELOPMENT"
        subtitle="Learn Web Accessibility Through Games"
        facts={facts}
        className="lg:min-h-[529px] lg:grid-cols-[minmax(0,468px)_minmax(0,715px)] lg:pt-[57px] lg:pr-[11px] lg:pl-[clamp(20px,7vw,86px)]"
      >
        <img
          src={img('hero-laptop')}
          alt="Laptop showing the Dimmed Details page of the Equal Games website, with Start Game and Learn More buttons"
          width={1430}
          height={941}
          className="mx-auto h-auto w-full max-w-[715px]"
        />
      </CaseStudyHero>
      <CaseStudyBody sections={project.sections}>
        <Chapter id="overview" title="overview">
          <Callout title="what is Equal Games?">
            <p>
              Equal Games teaches students about web accessibility through
              games. I have been on the team since January 2026, coding the
              website from the team’s Figma screens.
            </p>
          </Callout>
        </Chapter>
        <Games />
        <Process />
        <Closing />
      </CaseStudyBody>
    </PageShell>
  )
}
