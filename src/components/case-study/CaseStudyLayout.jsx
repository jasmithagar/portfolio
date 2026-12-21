/**
 * Two-column case study layout: a 266px sidebar with a hairline divider on the
 * left and an ~889px content column. The sidebar is hidden on small screens.
 */
export default function CaseStudyLayout({ sidebar, children }) {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-1">
      <aside className="hidden w-[267px] shrink-0 border-r border-plum/30 lg:block">
        {sidebar}
      </aside>
      <div className="min-w-0 flex-1 px-5 pt-10 pb-20 sm:px-10 lg:pr-[70px] lg:pl-[54px]">
        <div className="mx-auto max-w-[889px]">{children}</div>
      </div>
    </div>
  )
}
export function CaseStudyTitle({ title, subtitle }) {
  return (
    <header className="text-center text-plum">
      <h1 className="font-figtree text-[30px] leading-[1.3] font-bold sm:text-[35.5px]">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-2 font-serif text-lg leading-[1.3] italic sm:text-[20.5px]">
          {subtitle}
        </p>
      ) : null}
    </header>
  )
}
/** ROLE / TEAM / DURATION / TOOLS row under a hairline rule. */
export function ProjectFacts({ facts }) {
  return (
    <div className="mx-auto mt-3 max-w-[847px]">
      <div className="mx-auto h-px max-w-[800px] bg-black/80" />
      <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4 text-center text-black sm:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-1">
            <dt className="font-figtree text-base leading-[1.3] font-bold">
              {fact.label}
            </dt>
            <dd className="mx-auto max-w-[196px] font-figtree text-xs leading-[1.3]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
export function SectionHeading({ id, children }) {
  return (
    <h2
      id={id}
      className="scroll-mt-8 font-figtree text-[24.9px] leading-[1.45] font-bold text-plum"
    >
      {children}
    </h2>
  )
}
export function Body({ children, className = '' }) {
  return (
    <p
      className={`max-w-[640px] font-inter text-base leading-[1.45] text-plum ${className}`}
    >
      {children}
    </p>
  )
}
export function Caption({ children }) {
  return (
    <p className="mt-5 font-inter text-[10.7px] leading-[1.45] text-plum">
      {children}
    </p>
  )
}
