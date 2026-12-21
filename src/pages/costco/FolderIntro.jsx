import Star from '@/components/Star'

/**
 * Scrapbook-style opening for the Costco case study: a file folder that swings
 * open to show the project's file card, printed screens and stickers.
 *
 * The collage is laid out in percentages of a 1100 x 660 stage so it scales
 * with the window; below the md breakpoint the pieces stack instead.
 */

const fields = [
  { label: 'PROJECT', value: 'Costco App Redesign', wide: true },
  { label: 'MY ROLE', value: 'Designer' },
  { label: 'DURATION', value: 'Spring 2026' },
  {
    label: 'TEAM',
    value: 'Michelle Yi, Megan Tran, Brianna Regione, Diana Ngo',
    wide: true,
  },
  { label: 'TOOLS', value: 'Figma, user research, prototyping', wide: true },
  {
    label: 'THE GOAL',
    value: 'Make Costco’s mobile storefront easier to navigate',
    wide: true,
  },
]

/** One collage piece that drops into place after the folder opens. */
function Piece({ className = '', delay = 0, children }) {
  return (
    <div
      className={`folder-piece @container ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function FileCard() {
  return (
    <div className="relative h-full rounded-[3px] bg-[#f7f1e3] pt-[9cqw] pr-[7cqw] pb-[22cqw] pl-[13cqw] text-ink shadow-[0_18px_40px_rgba(30,5,37,0.28)]">
      {/* binder holes */}
      <span className="absolute top-[18%] left-[4cqw] size-[3cqw] rounded-full bg-lilac shadow-inner" />
      <span className="absolute top-[52%] left-[4cqw] size-[3cqw] rounded-full bg-lilac shadow-inner" />
      <span className="absolute top-[86%] left-[4cqw] size-[3cqw] rounded-full bg-lilac shadow-inner" />

      <p className="font-helvetica text-[4.4cqw] leading-[1.05] font-bold tracking-tight">
        WELCOME
        <br />
        TO THE CASE FILE OF
      </p>
      <p className="mt-[1cqw] font-script text-[9cqw] leading-[1.2] text-ink">
        costco
      </p>

      <dl className="mt-[3cqw] grid grid-cols-2 border border-dashed border-ink/60">
        {fields.map((field) => (
          <div
            key={field.label}
            className={`border border-dashed border-ink/40 px-[2cqw] pt-[1cqw] pb-[1.6cqw] ${
              field.wide ? 'col-span-2' : ''
            }`}
          >
            <dt className="font-figtree text-[2.4cqw] leading-tight font-bold tracking-wide">
              {field.label}
            </dt>
            <dd className="font-hand text-[5cqw] leading-[1.15] text-[#2c3a8f]">
              {field.value}
            </dd>
          </div>
        ))}
      </dl>

      <div
        aria-hidden="true"
        className="absolute right-[6cqw] bottom-[5cqw] flex size-[17cqw] rotate-[-12deg] flex-col items-center justify-center rounded-full border-[0.6cqw] border-double border-[#3b4fd1] font-figtree text-[2.4cqw] leading-tight font-extrabold text-[#3b4fd1] opacity-85"
      >
        <span>CASE</span>
        <span className="text-[5cqw] leading-none">01</span>
        <span>STUDY</span>
      </div>
    </div>
  )
}

function Polaroid({
  src,
  alt,
  caption,
  aspect = 'aspect-[4/3]',
  className = '',
}) {
  return (
    <figure
      className={`relative bg-white p-[5cqw] pb-[14cqw] shadow-[0_14px_30px_rgba(30,5,37,0.3)] ${className}`}
    >
      <div className={`${aspect} overflow-hidden bg-[#0057b8]`}>
        <img
          src={src}
          alt={alt}
          className="size-full object-cover object-top"
        />
      </div>
      {caption ? (
        <figcaption className="absolute inset-x-0 bottom-[3cqw] text-center font-hand text-[8cqw] leading-none text-ink">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

function PaperClip({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 64"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="#9aa1ad"
      strokeWidth="2.4"
      strokeLinecap="round"
    >
      <path d="M8 22V8a5 5 0 0 1 10 0v40a8 8 0 0 1-16 0V16" />
    </svg>
  )
}

function ScreenStrip() {
  const screens = [
    '/images/costco/popular-categories.png',
    '/images/costco/membership-and-lists.png',
    '/images/costco/crowd-and-warehouse-info.png',
  ]
  return (
    <div className="flex h-full flex-col gap-[6%] bg-white p-[8%] shadow-[0_10px_24px_rgba(30,5,37,0.22)]">
      {screens.map((src) => (
        <div key={src} className="flex-1 overflow-hidden rounded-[4px] bg-sky">
          <img src={src} alt="" className="size-full object-cover object-top" />
        </div>
      ))}
    </div>
  )
}

export default function FolderIntro() {
  return (
    <section
      aria-label="Costco App Redesign case file"
      className="px-4 pt-8 pb-6 sm:px-8 md:pt-10"
    >
      {/* Desktop and tablet: the folder collage. */}
      <div className="relative mx-auto hidden aspect-[1100/660] max-w-[1100px] [perspective:2200px] md:block">
        {/* folder back with tab */}
        <div className="absolute inset-x-[4%] top-[9%] bottom-[2%]">
          <div className="absolute top-[-5%] left-[5%] h-[8%] w-[22%] rounded-t-2xl bg-[#c99cf5]" />
          <div className="absolute top-[-5%] right-[8%] h-[8%] w-[16%] rounded-t-2xl bg-[#c99cf5]" />
          <div className="absolute inset-0 rounded-[18px] bg-[#c99cf5] shadow-[0_24px_50px_rgba(30,5,37,0.25)]" />
        </div>

        <Piece
          className="absolute top-[22%] right-[13%] h-[66%] w-[15%] rotate-[3deg]"
          delay={650}
        >
          <ScreenStrip />
        </Piece>

        <Piece
          className="absolute top-[24%] left-[27%] h-[52%] w-[15%] rotate-[4deg]"
          delay={700}
        >
          <div className="flex h-full flex-col justify-center bg-[#e9f8ff] p-[10cqw] font-hand text-[13cqw] leading-[1.1] text-ink shadow-[0_8px_18px_rgba(30,5,37,0.18)]">
            how might we make grocery shopping less overwhelming?
          </div>
        </Piece>

        <Piece
          className="absolute top-[15%] left-[9%] w-[24%] rotate-[-5deg]"
          delay={800}
        >
          <Polaroid
            src="/images/costco/whats-new.png"
            alt="Redesigned Costco landing page"
            caption="what’s new, up front"
            aspect="aspect-[3/4]"
          />
        </Piece>

        <Piece
          className="absolute top-[13%] left-[33%] h-[84%] w-[37%] rotate-[-1deg]"
          delay={950}
        >
          <FileCard />
        </Piece>

        <Piece
          className="absolute top-[5%] left-[58%] w-[23%] rotate-[5deg]"
          delay={1100}
        >
          <Polaroid
            src="/images/costco/department-browsing.png"
            alt="Redesigned department browsing screen"
            caption="department browsing"
          />
          <PaperClip className="absolute -top-[9%] left-[18%] w-[9%]" />
        </Piece>

        <Piece
          className="absolute right-[10%] bottom-[12%] w-[16%] rotate-[-8deg]"
          delay={1250}
        >
          <div className="flex aspect-[5/3] flex-col justify-between rounded-[6px] bg-plum p-[8cqw] text-lilac shadow-[0_10px_22px_rgba(30,5,37,0.3)]">
            <p className="font-anon text-[8cqw] leading-tight">
              01 / MOBILE
              <br />
              EXPERIENCE
            </p>
            <p className="font-script text-[17cqw] leading-none text-white">
              redesign
            </p>
          </div>
        </Piece>

        <Piece className="absolute top-[30%] right-[3%] w-[6%]" delay={1350}>
          <Star className="w-full" rotate={14} />
        </Piece>
        <Piece className="absolute top-[42%] right-[7%] w-[4%]" delay={1400}>
          <Star className="w-full" rotate={-10} />
        </Piece>
        <Piece className="absolute top-[4%] left-[2%] w-[4.5%]" delay={1450}>
          <Star className="w-full" rotate={8} />
        </Piece>

        {/* front cover that swings open on load */}
        <div
          aria-hidden="true"
          className="folder-cover absolute inset-x-[4%] top-[9%] bottom-[2%] origin-left rounded-[18px] bg-[#b888ec] shadow-[0_24px_50px_rgba(30,5,37,0.3)]"
        >
          <span className="absolute top-[42%] left-1/2 -translate-x-1/2 font-script text-[5vw] text-white/90 lg:text-[56px]">
            costco
          </span>
        </div>
      </div>

      {/* Mobile: the same pieces, stacked. */}
      <div className="mx-auto flex max-w-[420px] flex-col items-center gap-6 md:hidden">
        <Piece className="w-[78%] rotate-[3deg]" delay={0}>
          <Polaroid
            src="/images/costco/whats-new.png"
            alt="Redesigned Costco landing page"
            caption="what’s new, up front"
          />
          <PaperClip className="absolute -top-[8%] left-[16%] w-[8%]" />
        </Piece>
        <Piece className="w-full rotate-[-1deg]" delay={150}>
          <FileCard />
        </Piece>
      </div>

      <a
        href="#case-study"
        className="mx-auto mt-6 block w-fit font-hand text-2xl text-ink hover:underline"
      >
        open the file ↓
      </a>
    </section>
  )
}
