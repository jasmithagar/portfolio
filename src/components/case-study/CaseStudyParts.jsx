import CaseStudyIndex from './CaseStudyIndex'

/** Paragraph style for the black case study pages. */
export const bodyText = 'font-azeret text-base leading-[21px] font-medium'

/** Title, keyword and project facts beside a preview, passed as children. */
export function CaseStudyHero({
  title,
  keyword,
  subtitle,
  facts,
  factsClass = 'w-60',
  factsColumns = 'grid-cols-2',
  className = '',
  children,
}) {
  return (
    <header
      className={`mx-auto grid w-full max-w-[1280px] items-center gap-12 px-5 py-14 text-white lg:gap-0 lg:py-0 ${className}`}
    >
      <div className="flex flex-col items-center gap-[18px] text-center">
        <h1 className="font-azeret text-[36px] leading-[1.3] font-semibold sm:text-5xl sm:leading-[1.3]">
          {title}
        </h1>
        <p className="rounded-xl bg-sky px-[7px] py-1.5 font-azeret text-sm leading-[18px] font-bold text-navy">
          {keyword}
        </p>
        {subtitle ? <p className={`${bodyText} text-sky`}>{subtitle}</p> : null}
        <dl
          className={`flex flex-col gap-[13px] font-azeret uppercase ${factsClass}`}
        >
          {facts.map((fact) => (
            <div key={fact.label} className={`grid ${factsColumns}`}>
              <dt className="self-center text-base leading-[21px] font-bold">
                {fact.label}
              </dt>
              <dd className="text-xs leading-[1.3] whitespace-pre-line">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {children}
    </header>
  )
}
/** Sticky index on the left, with the chapters 64px apart on the right. */
export function CaseStudyBody({ sections, children }) {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] text-white">
      <aside className="hidden w-[327px] shrink-0 pt-[23px] pl-[47px] lg:block">
        <CaseStudyIndex sections={sections} tone="dark" className="top-6" />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col gap-16 px-5 pt-4 pb-16 sm:px-10 lg:px-[45px]">
        {children}
      </div>
    </div>
  )
}
/** A main section. Its heading and subsections are 32px apart. */
export function Chapter({ id, title, children }) {
  return (
    <section id={id} className="flex scroll-mt-8 flex-col gap-8">
      <h2 className="font-figtree text-2xl leading-[1.32] font-black">
        {title}
      </h2>
      {children}
    </section>
  )
}
/** Light blue box that introduces a project. */
export function Callout({ title, children }) {
  return (
    <div className="rounded-xl bg-sky px-3 pt-2.5 pb-3.5 font-azeret text-navy">
      <h3 className="text-xl leading-[1.24] font-extrabold text-navy italic">
        {title}
      </h3>
      <div className={`mt-[9px] ${bodyText}`}>{children}</div>
    </div>
  )
}

/**
 * A smaller section with a light blue heading. Everything in it is 20px apart.
 * The eyebrow is a short label above the heading.
 */
export function Subsection({ title, eyebrow, children }) {
  return (
    <div className="flex flex-col gap-5">
      {eyebrow ? (
        <p className="font-azeret text-sm leading-[17px] font-bold">
          {eyebrow}
        </p>
      ) : null}
      <h3 className="font-azeret text-xl leading-[1.24] font-black text-sky italic">
        {title}
      </h3>
      {children}
    </div>
  )
}
export function Lead({ children }) {
  return (
    <p className="font-azeret text-base leading-[1.2] font-bold">{children}</p>
  )
}
/** A list of short titled paragraphs. */
export function TitledNotes({ notes }) {
  return (
    <div className="flex flex-col gap-5">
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

/** Light blue cards in two or three columns, each with a title and a short text. */
export function Cards({ cards, columns = 3 }) {
  return (
    <ul
      className={`grid gap-4 ${columns === 2 ? 'sm:grid-cols-2' : 'md:grid-cols-3'}`}
    >
      {cards.map(({ title, body }) => (
        <li
          key={title}
          className="rounded-xl bg-sky p-[18px] font-azeret text-navy"
        >
          <h4 className="text-base leading-[19px] font-bold">{title}</h4>
          <p className="mt-1.5 text-sm leading-5">{body}</p>
        </li>
      ))}
    </ul>
  )
}

/** Smaller cards on how a design answers the "how might we" questions. */
export function ResponseCards({ cards, columns = 3 }) {
  return (
    <ul
      className={`grid gap-4 font-azeret text-sm text-navy ${columns === 2 ? 'sm:grid-cols-2' : 'md:grid-cols-3'}`}
    >
      {cards.map(({ title, body }) => (
        <li key={title} className="rounded-xl bg-sky p-3.5">
          <h4 className="leading-[17px] font-bold text-navy">{title}</h4>
          <p className="mt-1.5 leading-5">{body}</p>
        </li>
      ))}
    </ul>
  )
}

/** The numbered "how might we" questions, three to a row. */
export function DesignQuestions({ questions }) {
  return (
    <ol className="grid gap-x-4 gap-y-8 text-center font-azeret text-base leading-[1.2] md:grid-cols-3">
      {questions.map((question, i) => (
        <li key={i} className="flex flex-col gap-4">
          <p className="rounded-xl bg-sky py-0.5 text-navy">HMW #0{i + 1}</p>
          <p className="flex min-h-[100px] flex-1 items-center justify-center rounded-xl border border-sky px-4 py-2.5">
            <span>{question}</span>
          </p>
        </li>
      ))}
    </ol>
  )
}

/** Button that opens a project's website in a new tab. */
export function WebsiteLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="w-fit rounded-xl bg-sky px-4 py-2.5 font-azeret text-sm leading-[18px] font-bold text-navy underline-offset-4 outline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-white"
    >
      {children}
    </a>
  )
}
