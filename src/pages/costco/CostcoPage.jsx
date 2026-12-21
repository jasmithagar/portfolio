import PageShell from '@/components/PageShell'
import usePageTitle from '@/lib/usePageTitle'
import {
  CaseStudyTitle,
  ProjectFacts,
} from '@/components/case-study/CaseStudyLayout'
import { getProject } from '@/lib/site'
import CaseStudyIndex from './CaseStudyIndex'
import FolderIntro from './FolderIntro'
import GrowingScreens from './GrowingScreens'
import RedesignGallery from './RedesignGallery'
const project = getProject('costco')
function Chapter({ id, number, title, lead, children }) {
  return (
    <section id={id} className="flex scroll-mt-8 flex-col gap-[18px]">
      <header className="flex flex-col gap-[7px]">
        <div className="h-px bg-[#455aa5]" />
        <p className="font-figtree text-xs leading-[17px] font-bold whitespace-pre-wrap text-mauve">
          {`CASE STUDY   /   ${number}`}
        </p>
        <h2 className="text-center font-figtree text-[30px] leading-[41px] font-extrabold text-ink sm:text-4xl">
          {title}
        </h2>
        {lead ? (
          <p className="text-center font-figtree text-[17px] leading-6 text-mauve">
            {lead}
          </p>
        ) : null}
      </header>
      {children}
    </section>
  )
}
function Card({ title, children, tone = 'light', minHeight }) {
  return (
    <div
      className={`flex flex-1 flex-col gap-2 rounded-[18px] p-6 text-ink ${minHeight} ${tone === 'white' ? 'bg-white' : 'bg-[#e9f8ff]'}`}
    >
      <h3 className="font-figtree text-xl leading-7 font-bold">{title}</h3>
      <p className="font-figtree text-[17px] leading-6">{children}</p>
    </div>
  )
}
const sketches = [
  {
    title: 'Paper sketch · First screen',
    body: 'Reduced repeat links and grouped savings and featured content.',
    src: '/images/costco/paper-sketch-first-screen.png',
    fit: 'object-contain',
  },
  {
    title: 'Paper sketch · Scrolled view',
    body: 'Explored where to place brand, deals, and editorial modules.',
    src: '/images/costco/paper-sketch-scrolled-view.png',
    fit: 'object-cover object-top',
  },
  {
    title: 'Low-fi · Landing page',
    body: 'Tested the hierarchy with consistent cards and department tiles.',
    src: '/images/costco/low-fi-landing-page.png',
    fit: 'object-contain',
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
export default function CostcoPage() {
  usePageTitle('Costco App Redesign')
  return (
    <PageShell background="bg-sky">
      <FolderIntro />
      <div id="case-study" className="scroll-mt-2">
        <GrowingScreens />
      </div>

      <div className="mx-auto flex w-full max-w-[1280px]">
        <aside className="hidden w-[267px] shrink-0 border-r border-plum/30 pl-[42px] lg:block">
          <CaseStudyIndex sections={project.sections} />
        </aside>

        <div className="min-w-0 flex-1 px-5 pt-[46px] pb-24 sm:px-10 lg:pr-[74px] lg:pl-[57px]">
          <div className="mx-auto max-w-[880px]">
            <CaseStudyTitle
              title={project.title}
              subtitle="Making Costco’s mobile storefront easier to navigate"
            />
            <ProjectFacts
              facts={[
                { label: 'ROLE', value: 'DESIGNER' },
                {
                  label: 'TEAM',
                  value: 'Michelle Yi, Megan Tran, Brianna Regione, Diana Ngo',
                },
                { label: 'DURATION', value: 'SPRING 2026' },
                { label: 'TOOLS', value: 'FIGMA, USER RESEARCH, PROTOTYPING' },
              ]}
            />

            <div className="mt-12 flex flex-col gap-[58px]">
              <Chapter id="overview" number="01" title="Overview">
                <div className="flex flex-col gap-4 md:flex-row">
                  <Card
                    title="What is Costco?"
                    tone="white"
                    minHeight="min-h-[170px]"
                  >
                    Costco is a membership-based warehouse retailer. Members
                    shop for groceries and household essentials in bulk and use
                    services such as gas, pharmacy, and optical.
                  </Card>
                  <Card
                    title="What wasn’t working?"
                    tone="white"
                    minHeight="min-h-[170px]"
                  >
                    The app crowded key actions with promotions, repeated
                    information, and inconsistent screens. Some tasks sent
                    shoppers into separate web views, making the app feel
                    fragmented.
                  </Card>
                </div>
              </Chapter>

              <Chapter
                id="user-research"
                number="02"
                title="User research"
                lead="We combined interviews, a survey, and task-based testing of the existing app to compare what shoppers said they needed with what they could actually find."
              >
                <div className="flex flex-col gap-4 md:flex-row">
                  <Card title="Interviews" minHeight="min-h-[210px]">
                    I interviewed two shoppers: one used the Costco app for
                    receipts and checked sales across stores; the other valued
                    clear prices, coupons, and store maps.
                  </Card>
                  <Card title="Survey · 28 responses" minHeight="min-h-[210px]">
                    About 90% prepared before grocery shopping, often by making
                    a list or checking their pantry. Respondents prioritized
                    digital coupons and accurate inventory.
                  </Card>
                  <Card title="Task-based testing" minHeight="min-h-[210px]">
                    We asked shoppers to find warehouse hours, add grapes to
                    their cart, save and retrieve a list, show a membership
                    card, and match tires to a vehicle.
                  </Card>
                </div>
                <div className="flex flex-col gap-2 rounded-[18px] bg-[#0b122d] p-6">
                  <h3 className="font-figtree text-[19px] leading-[27px] font-bold text-white">
                    Where shoppers got stuck
                  </h3>
                  <p className="font-figtree text-[17px] leading-6 text-[#f8edff]">
                    Search didn’t reliably surface grapes, and adding them could
                    send shoppers into Same-Day. Saved lists were hard to find
                    again, and the warehouse banner didn’t always show the hours
                    people were looking for.
                  </p>
                </div>
              </Chapter>

              <Chapter
                id="research-synthesis"
                number="03"
                title="Research synthesis"
                lead="The team grouped observations by recurring friction: planning a trip, finding products, and reaching the few features shoppers came for."
              >
                <div className="flex flex-col gap-4 md:flex-row">
                  <Card
                    title="Make the essentials visible"
                    minHeight="min-h-[196px]"
                  >
                    Membership, savings, and useful warehouse information are
                    reasons to open the app. Put relevant features ahead of
                    repeated promotional links.
                  </Card>
                  <Card
                    title="Help shoppers plan ahead"
                    minHeight="min-h-[196px]"
                  >
                    People want reliable inventory, useful search, and ways to
                    plan. Long lines, crowds, and large stores made wasted trips
                    and extra walking frustrating.
                  </Card>
                  <Card
                    title="Make the page easier to scan"
                    minHeight="min-h-[196px]"
                  >
                    Slow or cluttered screens and inconsistent web views made
                    basic tasks harder. Use a consistent hierarchy and give each
                    section a clear purpose.
                  </Card>
                </div>
              </Chapter>

              <Chapter
                id="how-might-we"
                number="04"
                title="How might we?"
                lead="Three questions guided the redesign across the team."
              >
                <ol className="flex flex-col gap-[15px] rounded-[18px] bg-[#0b122d] p-[25px]">
                  {questions.map((q, i) => (
                    <li key={q} className="flex items-center gap-4">
                      <span className="font-figtree text-sm leading-5 font-extrabold text-[#debbff]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-figtree text-[19px] leading-[27px] font-bold text-white">
                        {q}
                      </span>
                    </li>
                  ))}
                </ol>
              </Chapter>

              <Chapter
                id="paper-low-fi"
                number="05"
                title="Paper prototypes & low-fi"
                lead="I used sketches and wireframes to try a lighter top area, repeatable content modules, and different search placements before committing to the redesigned landing page."
              >
                <div className="grid gap-4 md:grid-cols-3">
                  {sketches.map((s) => (
                    <figure
                      key={s.title}
                      className="flex min-h-[425px] flex-col gap-2 rounded-[18px] bg-lavender p-[15px]"
                    >
                      <div className="relative h-[300px] overflow-hidden rounded-[10px] bg-white">
                        <img
                          src={s.src}
                          alt={s.title}
                          className={`absolute inset-0 size-full ${s.fit}`}
                        />
                      </div>
                      <figcaption>
                        <p className="font-figtree text-base leading-[23px] font-bold text-ink">
                          {s.title}
                        </p>
                        <p className="mt-2 font-figtree text-[15px] leading-[21px] text-mauve">
                          {s.body}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </Chapter>

              <Chapter
                id="high-fidelity"
                number="06"
                title="High-fidelity designs"
                lead="Start with my landing-page redesign, then use the tabs to explore the rest of the team’s work."
              >
                <RedesignGallery />
                <div className="flex flex-col gap-2 rounded-[18px] bg-[#e2c4fa] p-[18px] text-ink">
                  <h3 className="font-figtree text-sm leading-5 font-extrabold">
                    Design team
                  </h3>
                  <p className="font-figtree text-base leading-[23px]">
                    {team.join(' · ')}
                  </p>
                </div>
              </Chapter>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
