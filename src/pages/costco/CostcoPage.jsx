import PageShell from '@/components/PageShell'
import PhoneScreen from '@/components/PhoneScreen'
import {
  Callout,
  Cards,
  CaseStudyBody,
  CaseStudyHero,
  Chapter,
  DesignQuestions,
  ResponseCards,
  Subsection,
  TitledNotes,
  bodyText,
} from '@/components/case-study/CaseStudyParts'
import TabbedFigures from '@/components/case-study/TabbedFigures'
import { getProject } from '@/lib/site'
import usePageTitle from '@/lib/usePageTitle'
import { landingPage } from './gallery-data'
import ScreenRow from './ScreenRow'
import TeamGallery from './TeamGallery'
import { asset } from '@/lib/asset'

const project = getProject('costco')
const finalDesignsUrl = 'https://www.figma.com/deck/MdWOIwd9nKoBSSPyqAr0VM'

const facts = [
  { label: 'Role', value: 'Designer' },
  { label: 'Duration', value: 'Spring 2026' },
  { label: 'Tools', value: 'Figma' },
  { label: 'Organization', value: 'Design Innovation Illinois' },
  {
    label: 'Team',
    value: 'Michelle Yi, Megan Tran, Brianna Regione, Diana Ngo',
  },
]

const heroScreens = [
  {
    name: 'whats-new',
    alt: 'Redesigned landing page with What’s New up front',
  },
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

const stuckPoints = [
  {
    title: 'Where shoppers got stuck',
    body: 'Search didn’t reliably surface grapes, and adding them could send shoppers into Same-Day. Saved lists were hard to find again, and the warehouse banner didn’t always show the hours people were looking for.',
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
  'Make grocery shopping feel less overwhelming and more user-friendly?',
  'Make features that users deem relevant more visible and easier to access?',
  'Make the Costco shopping experience more time-efficient?',
]

const sketches = [
  {
    id: 'paper-sketch-1',
    label: 'paper sketch #1',
    title: 'Paper sketch · First screen',
    body: 'Reduced repeat links and grouped savings and featured content.',
    src: asset('/images/costco/paper-sketch-first-screen.png'),
    alt: 'Hand-drawn wireframes of the Costco landing page, with notes on what to move, group and keep',
  },
  {
    id: 'paper-sketch-2',
    label: 'paper sketch #2',
    title: 'Paper sketch · Scrolled view',
    body: 'Explored where to place brand, deals, and editorial modules.',
    src: asset('/images/costco/paper-sketch-scrolled-view.png'),
    alt: 'Hand-drawn wireframe of the landing page after scrolling, with notes on each module',
  },
  {
    id: 'costco-low-fi',
    label: 'low-fi',
    title: 'Low-fi · Landing page',
    body: 'Tested the hierarchy with consistent cards and department tiles.',
    src: asset('/images/costco/low-fi-landing-page.png'),
    alt: 'Gray low-fi of the landing page with search, savings links, product cards and department tiles',
  },
]

const team = [
  {
    title: 'Design team',
    body: 'Jasmitha Garre · Michelle Yi · Megan Tran · Brianna Regione · Diana Ngo',
  },
]

const reflections = [
  {
    title: 'information overload',
    body: 'One of the main things we noticed with the Costco app was that there was information overload. It was hard to find what you wanted, and things were hidden. While designing the landing screen, I found out the top horizontal nav bar was scrollable, even though it did not seem to be. Features like that do not help the app at all.',
  },
  {
    title: 'keeping Costco’s ideals',
    body: 'We also had to keep in mind some of Costco’s ideals, like promoting Kirkland, Costco’s brand, first, and keeping Costco’s design system while simplifying the application.',
  },
  {
    title: 'choosing what to keep',
    body: 'A hard decision we had to make was choosing which features to take out of the landing screen and which ones to keep. Although I did not like all the advertisements on the landing screen, I knew it was important for Costco to promote their products, so I had to make sure to include a healthy amount of that in the application. A lot of features were repeated, like savings, and some features, like pharmacy, did not make sense on the landing page.',
  },
  {
    title: 'reorganizing services',
    body: 'Our main task was reevaluating where things belonged, like creating Services in the bottom navigation bar to hold the pharmacy, vision, travel, and tire services that Costco offers. We wanted to make that separate from the bulk groceries and essentials that they sell.',
  },
]

function Overview() {
  return (
    <Chapter id="overview" title="overview">
      <p className={bodyText}>
        I worked on this redesign as part of a team of five in Design Innovation
        Illinois, a student organization at UIUC.
      </p>
      <Callout title="what is Costco?">
        <p>
          Costco is a membership-based warehouse retailer. Members shop for
          groceries and household essentials in bulk and use services such as
          gas, pharmacy, and optical.
        </p>
      </Callout>
      <Subsection title="what wasn’t working?">
        <p className={bodyText}>
          The app crowded key actions with promotions, repeated information, and
          inconsistent screens. Some tasks sent shoppers into separate web
          views, making the app feel fragmented.
        </p>
      </Subsection>
      <p className="font-azeret text-xs leading-[1.3]">
        This is a student concept project and is not affiliated with or endorsed
        by Costco.
      </p>
    </Chapter>
  )
}

function Research() {
  return (
    <Chapter id="research" title="research">
      <Subsection title="user research">
        <p className={bodyText}>
          We combined interviews, a survey, and task-based testing of the
          existing app to compare what shoppers said they needed with what they
          could actually find.
        </p>
        <Cards cards={researchMethods} />
        <TitledNotes notes={stuckPoints} />
      </Subsection>

      <Subsection title="research synthesis">
        <p className={bodyText}>
          The team grouped observations by recurring friction: planning a trip,
          finding products, and reaching the few features shoppers came for.
        </p>
        <Cards cards={synthesis} />
      </Subsection>

      <Subsection title="how might we?">
        <p className={bodyText}>
          Three questions guided the redesign across the team.
        </p>
        <DesignQuestions questions={questions} />
      </Subsection>
    </Chapter>
  )
}

function Process() {
  return (
    <Chapter id="process" title="process">
      <Subsection title="paper prototypes &amp; low-fi">
        <p className={bodyText}>
          I used sketches and wireframes to try a lighter top area, repeatable
          content modules, and different search placements before committing to
          the redesigned landing page.
        </p>
        <TabbedFigures
          label="Paper prototypes and low-fi"
          figures={sketches}
          matted
        />
      </Subsection>
    </Chapter>
  )
}

function FinalDesign() {
  return (
    <Chapter id="final-design" title="final design">
      <Subsection eyebrow="MY WORK!" title={landingPage.title}>
        <p className={bodyText}>{landingPage.body}</p>
        <ScreenRow screens={landingPage.screens} />
        <ResponseCards cards={landingPage.hmw} />
      </Subsection>

      <Subsection title="what my team designed">
        <TitledNotes notes={team} />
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
      </Callout>
      <Subsection title="reflection">
        <TitledNotes notes={reflections} />
      </Subsection>
      <Subsection title="what’s next">
        <p className={bodyText}>
          The next step would be to do user testing again to see if the changes
          we made based on our How Might We questions had the effect we expected
          them to.
        </p>
      </Subsection>
    </Chapter>
  )
}

export default function CostcoPage() {
  usePageTitle(project.title)
  return (
    <PageShell background="bg-black">
      <CaseStudyHero
        title="COSTCO APP REDESIGN"
        keyword="UX DESIGN"
        subtitle="Making Costco’s mobile storefront easier to navigate"
        facts={facts}
        factsClass="w-[285px]"
        factsColumns="grid-cols-[135px_1fr]"
        className="lg:min-h-[573px] lg:grid-cols-[370px_minmax(0,694px)] lg:justify-center lg:gap-14 lg:pt-[57px]"
      >
        <ul className="mx-auto grid w-full max-w-[694px] grid-cols-2 gap-5 max-sm:max-w-[330px] sm:grid-cols-4 sm:gap-[26px]">
          {heroScreens.map(({ name, alt }) => (
            <li key={name}>
              <PhoneScreen
                src={asset(`/images/costco/${name}.png`)}
                alt={alt}
                className="w-full rounded-[19px]"
              />
            </li>
          ))}
        </ul>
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
