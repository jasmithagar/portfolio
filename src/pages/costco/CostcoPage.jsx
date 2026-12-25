import PageShell from '@/components/PageShell'
import PhoneScreen from '@/components/PhoneScreen'
import CaseStudyIndex from '@/components/case-study/CaseStudyIndex'
import { getProject } from '@/lib/site'
import usePageTitle from '@/lib/usePageTitle'
import { landingPage } from './gallery-data'
import ScreenRow from './ScreenRow'
import SketchGallery from './SketchGallery'
import TeamGallery from './TeamGallery'

const project = getProject('costco')

const facts = [
  { label: 'Role', value: 'Designer' },
  { label: 'Duration', value: 'Spring 2026' },
  { label: 'Tools', value: 'Figma, User research, Prototyping' },
  {
    label: 'Team',
    value: 'Michelle Yi, Megan Tran, Brianna Regione, Diana Ngo',
  },
]

const heroScreens = [
  { name: 'whats-new', alt: 'Redesigned landing page with What’s New up front' },
  { name: 'whats-new-list', alt: 'Redesigned What’s New product list' },
  { name: 'department-browsing', alt: 'Redesigned department browsing' },
  { name: 'hero-4', alt: 'Redesigned Selected For You section' },
]

const researchMethods = [
  {
    title: 'Interviews',
    body: 'I interviewed two shoppers: one used the Costco app for receipts and checked sales across stores; the other valued clear prices, coupons, and store maps.',
  },
  {
    title: 'Survey · 28 responses',
    body: 'About 90% prepared before grocery shopping, often by making a list or checking their pantry. Respondents prioritized digital coupons and accurate inventory.',
  },
  {
    title: 'Task-based testing',
    body: 'We asked shoppers to find warehouse hours, add grapes to their cart, save and retrieve a list, show a membership card, and match tires to a vehicle.',
  },
]

const synthesis = [
  {
    title: 'Make the essentials visible',
    body: 'Membership, savings, and useful warehouse information are reasons to open the app. Put relevant features ahead of repeated promotional links.',
  },
  {
    title: 'Help shoppers plan ahead',
    body: 'People want reliable inventory, useful search, and ways to plan. Long lines, crowds, and large stores made wasted trips and extra walking frustrating.',
  },
  {
    title: 'Make the page easier to scan',
    body: 'Slow or cluttered screens and inconsistent web views made basic tasks harder. Use a consistent hierarchy and give each section a clear purpose.',
  },
]

const questions = [
  'Make grocery shopping feel less overwhelming and more user friendly?',
  'Make features that users deem relevant more visible and easier to access?',
  'Make the Costco shopping experience more time-efficient?',
]

const team = [
  'Jasmitha Garre',
  'Michelle Yi',
  'Megan Tran',
  'Brianna Regione',
  'Diana Ngo',
]

const bodyText = 'font-azeret text-base leading-[21px] font-medium'

function ChapterHeading({ children }) {
  return (
    <h2 className="font-figtree text-2xl leading-[1.32] font-black">
      {children}
    </h2>
  )
}

function Subheading({ children }) {
  return (
    <h3 className="font-azeret text-xl leading-[1.24] font-black text-sky italic">
      {children}
    </h3>
  )
}

function Cards({ items, titleClassName = 'text-base leading-[19px]' }) {
  return (
    <ul className="mt-5 grid gap-4 md:grid-cols-3">
      {items.map(({ title, body }) => (
        <li
          key={title}
          className="rounded-xl bg-sky p-[18px] font-azeret text-cocoa"
        >
          <h4 className={`font-bold ${titleClassName}`}>{title}</h4>
          <p className="mt-1.5 text-sm leading-5">{body}</p>
        </li>
      ))}
    </ul>
  )
}

function Hero() {
  return (
    <header className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-5 py-14 lg:min-h-[657px] lg:grid-cols-[370px_minmax(0,1fr)] lg:gap-14 lg:px-20 lg:py-10">
      <div className="flex flex-col items-center gap-[18px] text-center">
        <h1 className="font-azeret text-[36px] leading-[1.2] font-semibold uppercase sm:text-5xl">
          {project.title}
        </h1>
        <p className="rounded-xl bg-sky px-[7px] py-1.5 font-azeret text-sm leading-[18px] font-bold text-cocoa uppercase">
          {project.kicker}
        </p>
        <p className={`text-sky ${bodyText}`}>
          Making Costco’s mobile storefront easier to navigate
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
      <ul className="mx-auto grid w-full max-w-[694px] grid-cols-2 gap-5 max-sm:max-w-[330px] sm:grid-cols-4 sm:gap-[26px]">
        {heroScreens.map(({ name, alt }) => (
          <li key={name}>
            <PhoneScreen
              src={`/images/costco/${name}.png`}
              alt={alt}
              className="w-full rounded-[19px] border-[5px]!"
            />
          </li>
        ))}
      </ul>
    </header>
  )
}

function Overview() {
  return (
    <section id="overview" className="scroll-mt-8">
      <ChapterHeading>overview</ChapterHeading>
      <div className="mt-7 rounded-xl bg-sky px-3 pt-2.5 pb-3.5 font-azeret text-cocoa">
        <h3 className="text-xl leading-[1.24] font-extrabold text-navy italic">
          what is Costco?
        </h3>
        <p className={`mt-[9px] ${bodyText}`}>
          Costco is a membership-based warehouse retailer. Members shop for
          groceries and household essentials in bulk and use services such as
          gas, pharmacy, and optical.
        </p>
      </div>
      <div className="mt-7">
        <Subheading>what wasn’t working?</Subheading>
        <p className={`mt-5 ${bodyText}`}>
          The app crowded key actions with promotions, repeated information, and
          inconsistent screens. Some tasks sent shoppers into separate web
          views, making the app feel fragmented.
        </p>
      </div>
    </section>
  )
}

function Research() {
  return (
    <section id="research" className="scroll-mt-8">
      <ChapterHeading>research</ChapterHeading>

      <div className="mt-7">
        <Subheading>user research</Subheading>
        <p className={`mt-5 ${bodyText}`}>
          We combined interviews, a survey, and task-based testing of the
          existing app to compare what shoppers said they needed with what they
          could actually find.
        </p>
        <Cards items={researchMethods} />
        <h4 className="mt-[30px] font-azeret text-base leading-[21px] font-bold">
          Where shoppers got stuck
        </h4>
        <p className={`mt-2 ${bodyText}`}>
          Search didn’t reliably surface grapes, and adding them could send
          shoppers into Same-Day. Saved lists were hard to find again, and the
          warehouse banner didn’t always show the hours people were looking for.
        </p>
      </div>

      <div className="mt-7">
        <Subheading>research synthesis</Subheading>
        <p className={`mt-5 ${bodyText}`}>
          The team grouped observations by recurring friction: planning a trip,
          finding products, and reaching the few features shoppers came for.
        </p>
        <Cards items={synthesis} />
      </div>

      <div className="mt-7">
        <Subheading>how might we?</Subheading>
        <p className={`mt-5 ${bodyText}`}>
          Three questions guided the redesign across the team.
        </p>
        <ol className="mt-5 grid gap-x-4 gap-y-8 text-center font-azeret text-base leading-[1.2] md:grid-cols-3">
          {questions.map((question, i) => (
            <li key={question} className="flex flex-col gap-4">
              <p className="rounded-xl bg-sky py-0.5 text-cocoa">
                HMW #0{i + 1}
              </p>
              <p className="flex min-h-[100px] flex-1 items-center justify-center rounded-xl border border-sky px-4 py-3">
                {question}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="scroll-mt-8">
      <ChapterHeading>process</ChapterHeading>
      <div className="mt-7">
        <Subheading>paper prototypes &amp; low-fi</Subheading>
        <p className={`mt-5 mb-5 ${bodyText}`}>
          I used sketches and wireframes to try a lighter top area, repeatable
          content modules, and different search placements before committing to
          the redesigned landing page.
        </p>
        <SketchGallery />
      </div>
    </section>
  )
}

function FinalDesign() {
  return (
    <section id="final-design" className="scroll-mt-8">
      <ChapterHeading>final design</ChapterHeading>
      <p className={`mt-7 ${bodyText}`}>
        Start with my landing-page redesign, then use the tabs to explore the
        rest of the team’s work.
      </p>

      <div className="mt-[30px]">
        <p className="mb-3 font-azeret text-sm leading-[17px] font-bold">
          MY WORK !
        </p>
        <Subheading>{landingPage.title}</Subheading>
        <p className={`mt-3 mb-9 ${bodyText}`}>{landingPage.body}</p>
        <ScreenRow screens={landingPage.screens} />
        <Cards
          items={landingPage.hmw}
          titleClassName="text-sm leading-[17px] text-navy"
        />
      </div>

      <div className="mt-7">
        <Subheading>what my team designed</Subheading>
        <h4 className="mt-5 font-azeret text-base leading-[21px] font-bold">
          Design team
        </h4>
        <p className={`mt-2 mb-5 ${bodyText}`}>{team.join(' · ')}</p>
        <TeamGallery />
      </div>
    </section>
  )
}

export default function CostcoPage() {
  usePageTitle(project.title)
  return (
    <PageShell background="bg-espresso" navBackground="bg-sky" navTone="light">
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
          <div className="flex min-w-0 flex-1 flex-col gap-16 px-5 pt-[18px] pb-24 sm:px-10 lg:pr-11 lg:pl-[46px]">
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
