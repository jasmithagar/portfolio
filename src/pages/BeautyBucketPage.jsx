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
import LaptopVideo from '@/components/case-study/LaptopVideo'
import ScreenPanel from '@/components/case-study/ScreenPanel'
import TabbedFigures from '@/components/case-study/TabbedFigures'
import { getProject } from '@/lib/site'
import usePageTitle from '@/lib/usePageTitle'
import { asset } from '@/lib/asset'

const project = getProject('beauty-bucket')
const websiteUrl = 'https://cs409finalproject-49v1.onrender.com/'

const facts = [
  { label: 'Role', value: 'Design & development' },
  { label: 'Duration', value: 'Around 3 weeks, Nov – Dec 2026' },
  {
    label: 'Tools',
    value:
      'Figma,\nFigma Make,\nHTML, CSS,\nJavaScript,\nNode.js,\nExpress,\nMongoDB,\nClaude Code,\nChatGPT',
  },
  { label: 'Team', value: 'Kayla Sison, Mithali Iyer' },
]

const img = (name) => asset(`/images/beauty-bucket/${name}.webp`)

const why = [
  {
    title: 'why Beauty Bucket?',
    body: 'We wanted to create an application that solved a real problem. When we were brainstorming ideas, recipe books and an art finder came to mind, but we wanted a stronger connection to the problem. We started talking about makeup, and a favor my roommate had asked of me came to mind. She was visiting home and asked me to check her foundation shade from her makeup. She was not carrying all her makeup products and knew she was running out of foundation, but could not remember exactly what shade she used. Since I was at our apartment, she had to ask me to sift through her makeup to find the shade. These inconveniences are the reason we focused on Beauty Bucket.',
  },
]

const brief = [
  {
    title: 'Full stack',
    body: 'The project needed a front end, an API, a JavaScript back end, and at least one database.',
  },
  {
    title: 'User accounts',
    body: 'The project needed user authentication.',
  },
  {
    title: 'Heuristic evaluation',
    body: 'Teams evaluated each other’s prototypes, and each project needed at least one revision.',
  },
]

const paperPrototypes = [
  {
    id: 'paper-shelf',
    label: 'shelf',
    title: 'Paper prototype · shelf',
    src: img('paper-shelf'),
    alt: 'Pencil sketch of the shelf page, with rows for eye, lip and base products',
    width: 1600,
    height: 1206,
  },
  {
    id: 'paper-product',
    label: 'product pop-up',
    title: 'Paper prototype · product pop-up',
    src: img('paper-product'),
    alt: 'Pencil sketch of the product pop-up, with the category, brand, product, name and shade beside a drawing of the product',
    width: 1600,
    height: 1145,
  },
  {
    id: 'paper-feed',
    label: 'feed',
    title: 'Paper prototype · feed',
    src: img('paper-feed'),
    alt: 'Pencil sketch of the feed page, with posts in two columns',
    width: 1600,
    height: 1205,
  },
  {
    id: 'paper-wishlist',
    label: 'wishlist',
    title: 'Paper prototype · wishlist',
    src: img('paper-wishlist'),
    alt: 'Pencil sketch of the wishlist page, with products in a grid of different sizes',
    width: 1600,
    height: 1205,
  },
]

const pages = [
  { name: 'shelf', title: 'your shelf', credit: 'my design' },
  { name: 'product', title: 'product pop-up', credit: 'my design' },
  { name: 'feed', title: 'your feed', credit: 'Kayla’s design' },
  { name: 'post', title: 'post overlay', credit: 'Kayla’s design' },
  { name: 'wishlist', title: 'your wishlist', credit: 'Mithali’s design' },
  { name: 'profile', title: 'your profile', credit: 'Kayla’s design' },
]

/** The six pages at one level of detail, "low-fi" or "high-fi". */
const pageScreens = (fidelity) =>
  pages.map(({ name, title, credit }) => ({
    src: img(`${fidelity}-${name}`),
    alt: `${fidelity === 'low-fi' ? 'Low-fi' : 'High-fi'} of ${title}`,
    label: `${title} · ${credit}`,
  }))
const lowFis = pageScreens('low-fi')
const highFis = pageScreens('high-fi')

const designChoices = [
  {
    title: 'your shelf',
    body: 'This project grew out of personal experience instead of formal research. We decided on the design of each page by everyone drawing their own paper prototypes and talking about what we liked from each page to create a design we all liked. The shelf was designed to look like a makeup or bathroom shelf that holds your products. Although we had a filter button we wanted to implement, we also wanted to organize the products, so separating them by product type, like eye, face, or lip, helps users find products faster.',
  },
  {
    title: 'product pop-up',
    body: 'I wanted the pop-up to hold all of a product’s details in one place while keeping the look clean and visually appealing. Since makeup labels wear off and packaging gets lost, having those details saved makes it easier to buy the same product again.',
  },
  {
    title: 'from paper wireframes to working prototypes',
    body: 'The biggest difference from sketching to high-fidelity screens was making sure to complete the user flows, which meant completion screens, review screens, and button pop-ups. While sketching the paper wireframes, it was easy to forget that each button has to have its own pop-up screen, or that exits and undos are important to add if a user makes a mistake.',
  },
]

const wishlistSteps = [
  {
    src: img('add-1'),
    alt: 'Pop-up with a grid of product types',
    label: '1. product type',
  },
  {
    src: img('add-2'),
    alt: 'Pop-up with a grid of product categories',
    label: '2. product category',
  },
  {
    src: img('add-3'),
    alt: 'Pop-up with six products to choose from',
    label: '3. pick products',
  },
]

const evaluation = [
  {
    title: 'What we heard',
    body: 'Some evaluators didn’t understand certain tags. One asked what “EWG Verified” means, and another wondered why “Canadian” was a tag.',
  },
  {
    title: 'Why it mattered',
    body: 'People who are new to makeup could feel intimidated by a long list of tags they don’t know.',
  },
  {
    title: 'What we changed',
    body: 'As a team, we cut the list to the most common tags and added a help button meant to explain each one in plain language.',
  },
]

const tagScreens = [
  {
    src: img('tags-before'),
    alt: 'Product tags window with four full rows of tags',
    label: 'before · 24 tags',
  },
  {
    src: img('tags-after'),
    alt: 'Product tags window with fewer tags and a help button in the corner',
    label: 'after · 16 tags and a help button',
  },
]

const myWork = [
  {
    title: 'Design',
    body: 'I designed the shelf and the product pop-up, from paper prototypes to high-fis.',
  },
  {
    title: 'Code',
    body: 'I developed the main feed and the post overlay. I also created the database in MongoDB and built the API connections for posts: loading the feed, creating and deleting posts, liking, and commenting.',
  },
  {
    title: 'Coordination',
    body: 'I kept us on task by scheduling meetings, setting a deadline for each task, and assigning work.',
  },
]

const feedback = [
  {
    title: 'Adding products',
    body: 'People wondered about adding their own products and images.',
  },
  {
    title: 'Overall',
    body: 'The website is good for people who are not well versed in makeup products, but the interface could look more modern.',
  },
]

const reflections = [
  {
    title: 'working as a team',
    body: 'Our team of three had skill sets in UX/UI and front-end applications, but not as much in back-end applications. This proved to be a little tricky, but we used Claude Code and ChatGPT to help us with the back end. Designing the user interface and coding our individual features were pretty easy, but when it came to the back end, we had to be more careful about not stepping on each other’s code. With such a short time frame of 3 weeks, it was hard to have to wait for a teammate to finish their code before you could finish your own part, but we were able to complete a working prototype.',
  },
  {
    title: 'using AI',
    body: 'We included the use of AI to help code the website, but we wanted to make sure the design was our own. We did not want to depend on AI for the idea, designs, or features of the application. Because of that, it took us longer in the beginning phases.',
  },
  {
    title: 'missing product images',
    body: 'While connecting the makeup database, we realized a lot of products were missing images. This was not helpful, as we were depending on images to be available for the shelf, wishlist, and feed. This proved to be an issue, but one we could not solve right away. With more time, we could have researched other databases or found a way to pull product images from makeup brands’ websites, with their permission.',
  },
  {
    title: 'what I learned',
    body: 'This was my first time creating a full-stack application. Previous projects had instructions on exactly what to do, but this project let us do whatever we wanted as long as we had the basic components. This allowed our team to learn a lot about applications and also how to use AI to help build the back end of our application. I also learned that user flows are very important to include while designing, since we forgot to design completion pages and button pop-ups.',
  },
]

function Overview() {
  return (
    <Chapter id="overview" title="overview">
      <Callout title="what is Beauty Bucket?">
        <p>
          Beauty Bucket helps people store their makeup details, create a
          wishlist, and see other people’s items in one place. It was my final
          project for CS 409, made in a team of three.
        </p>
      </Callout>
      <Subsection title="the problem">
        <p className={bodyText}>
          Makeup labels often wear off, packaging gets lost, or you may not
          remember the shade of the item you use. That makes it hard to replace
          a product with the exact same one.
        </p>
        <TitledNotes notes={why} />
      </Subsection>
      <Subsection title="how it’s different">
        <p className={bodyText}>
          Other apps show past purchases and wishlists, but people have to go
          back to each brand’s website to find a product. Beauty Bucket keeps
          products in one place, no matter where they were bought, and lets
          people see their friends’ lists.
        </p>
      </Subsection>
      <Subsection title="the brief">
        <p className={bodyText}>
          Our assignment was to create a database-backed web application that
          uses a RESTful API, with a strong focus on UX, UI, and responsiveness.
        </p>
        <Cards cards={brief} />
      </Subsection>
    </Chapter>
  )
}

function Process() {
  return (
    <Chapter id="process" title="process">
      <Subsection title="paper prototypes">
        <TabbedFigures
          label="Paper prototypes"
          figures={paperPrototypes}
          matted
        />
        <p className={`${bodyText} text-sky`}>
          Some messy paper prototypes from a group meeting to figure out what we
          wanted the website to look like.
        </p>
      </Subsection>

      <Subsection title="low-fis">
        <ScreenPanel screens={lowFis} aspect="414/269" />
      </Subsection>

      <Subsection title="high-fis">
        <ScreenPanel screens={highFis} aspect="414/371" />
      </Subsection>

      <Subsection title="my design choices">
        <TitledNotes notes={designChoices} />
      </Subsection>

      <Subsection title="adding a product to your wishlist">
        <p className={bodyText}>
          Users choose a product type and category, then pick the products to
          add to their wishlist.
        </p>
        <ScreenPanel screens={wishlistSteps} aspect="272/239" columns={3} />
      </Subsection>

      <Subsection title="heuristic evaluation">
        <p className={bodyText}>
          Evaluators told us our product tags were confusing, which led to a
          major change. The issue fell under two heuristics: help, and aesthetic
          and minimalist design.
        </p>
        <Cards cards={evaluation} />
        <ScreenPanel screens={tagScreens} aspect="414/294" />
        <p className={bodyText}>
          Evaluators suggested a question mark beside each tag. We chose one
          help button that opens an overlay, so the grid of tags stays
          uncluttered.
        </p>
      </Subsection>
    </Chapter>
  )
}

function FinalDesign() {
  return (
    <Chapter id="final-design" title="final design">
      <p className={bodyText}>
        We designed the screens in Figma, then used Claude Code and ChatGPT to
        help code the website.
      </p>
      <WebsiteLink href={websiteUrl}>Visit the website ↗</WebsiteLink>
      <LaptopVideo
        src={asset('/videos/beauty-bucket/website.mp4')}
        poster={img('website-poster')}
        label="Screen recording of the finished Beauty Bucket website: the feed, shelf, adding a product, wishlist and profile"
        frame={{ src: img('laptop-frame'), width: 1412, height: 759 }}
        screenClass="top-[5.8%] left-[8.57%] h-[84.19%] w-[82.79%] object-cover"
        className="mx-auto w-full max-w-[706px]"
      />
      <Subsection title="my work">
        <Cards cards={myWork} />
      </Subsection>
    </Chapter>
  )
}

function Closing() {
  return (
    <Chapter id="closing" title="closing">
      <Subsection title="feedback">
        <Cards cards={feedback} columns={2} />
      </Subsection>
      <Subsection title="reflection">
        <TitledNotes notes={reflections} />
      </Subsection>
      <Subsection title="what’s next">
        <p className={bodyText}>
          Next steps would include adding more features, like letting users add
          their own products to their shelf or having more customization when
          adding a product, like images or links. We would also want to
          modernize the interface, as it’s a little flat currently, and finish
          the help button’s explanations for each product tag. Since the
          timeline was only around 3 weeks to create a working website, we had
          to skip a few features that we wanted to add, like the filter button
          for your shelf and wishlist or the bookmark feature for feed posts.
          These features were in our high-fidelity screens but unfortunately
          could not be implemented fast enough.
        </p>
      </Subsection>
    </Chapter>
  )
}

export default function BeautyBucketPage() {
  usePageTitle(project.title)
  return (
    <PageShell background="bg-black">
      <CaseStudyHero
        title="BEAUTY BUCKET"
        keyword="PRODUCT DESIGN"
        facts={facts}
        factsClass="w-full max-w-[371px]"
        className="lg:min-h-[541px] lg:grid-cols-[minmax(0,468px)_minmax(0,715px)] lg:pt-[58px] lg:pr-[11px] lg:pl-[clamp(20px,7vw,86px)]"
      >
        <img
          src={img('hero-laptop')}
          alt="Laptop showing the Beauty Bucket feed, with posts about products people added"
          width={1430}
          height={939}
          className="mx-auto h-auto w-full max-w-[715px]"
        />
      </CaseStudyHero>
      <CaseStudyBody sections={project.sections}>
        <Overview />
        <Process />
        <FinalDesign />
        <Closing />
      </CaseStudyBody>
    </PageShell>
  )
}
