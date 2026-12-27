import CaseStudyIndex from './CaseStudyIndex'

/** Paragraph style for the black case study pages. */
export const bodyText = 'font-azeret text-base leading-[21px] font-medium'

/** Title, keyword and project facts beside a preview, passed as children. */
export function CaseStudyHero({
  title,
  keyword,
  keywordClass,
  subtitle,
  facts,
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
        <p
          className={`rounded-xl bg-sky py-1.5 font-azeret text-sm leading-[18px] font-bold text-cocoa ${keywordClass}`}
        >
          {keyword}
        </p>
        {subtitle ? <p className={`${bodyText} text-sky`}>{subtitle}</p> : null}
        <dl className="flex w-60 flex-col gap-[13px] font-azeret uppercase">
          {facts.map((fact) => (
            <div key={fact.label} className="grid grid-cols-2">
              <dt className="self-center text-base leading-[21px] font-bold">
                {fact.label}
              </dt>
              <dd className="text-xs leading-[1.3]">{fact.value}</dd>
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
/** A smaller section with a light blue heading. Everything in it is 20px apart. */
export function Subsection({ title, children }) {
  return (
    <div className="flex flex-col gap-5">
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
