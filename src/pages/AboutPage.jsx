import PageShell from '@/components/PageShell'
import Albums from '@/components/Albums'
import usePageTitle from '@/lib/usePageTitle'
import { site } from '@/lib/site'
import { asset } from '@/lib/asset'

export default function AboutPage() {
  usePageTitle('About')
  return (
    <PageShell background="bg-sky">
      <Intro />
      <Favorites />
      <Photos />
    </PageShell>
  )
}

/**
 * The first screen: with the nav bar (71px) it fills the window. From md up it
 * is sized in --u, one pixel of the 1280px wide Figma frame. On a short window
 * the portrait shrinks, down to a height that still fits the text.
 */
function Intro() {
  return (
    <div className="@container overflow-clip">
      <section className="relative mx-auto min-h-[calc(100svh-71px)] max-w-[1440px] md:[--h:clamp(max(600*var(--u),480px),100svh-71px,1300*var(--u))] md:h-[var(--h)] md:min-h-0 md:[--u:min(100cqw/1280,1.125px)]">
        {/* From md up the nav bar cuts off the top of the letters. */}
        <h1>
          <img
            src={asset('/images/about/title.webp')}
            alt="about me"
            width={1232}
            height={258}
            className="mx-auto h-auto w-full px-5 pt-6 md:absolute md:top-[calc(-45*var(--u))] md:left-[calc(24*var(--u))] md:w-[calc(1232*var(--u))] md:p-0"
          />
        </h1>
        <img
          src={asset('/images/about/portrait.jpg')}
          alt="Jasmitha smiling, in a black button-up shirt"
          width={1104}
          height={1335}
          className="mt-8 h-auto w-full px-5 md:absolute md:right-[calc(12*var(--u))] md:bottom-[calc(38*var(--u))] md:m-0 md:h-[min(445*var(--u),var(--h)-275*var(--u))] md:w-auto md:p-0"
        />
        <p className="px-5 py-8 font-figtree text-xl leading-[1.17] text-burgundy md:absolute md:bottom-[calc(50*var(--u))] md:left-[calc(37*var(--u))] md:w-[max(336*var(--u),300px)] md:p-0 md:text-[length:max(24*var(--u),18px)]">
          {site.bio}
        </p>
      </section>
    </div>
  )
}

function Favorites() {
  const { handle, photos, lines } = site.beli
  return (
    <div className="flex min-h-svh flex-col bg-wine text-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 pt-[39px] pb-16 sm:px-[82px]">
        <Albums />
        <section>
          <h2 className="font-anon text-[32px] leading-[30px] font-bold">
            beli: {handle}
          </h2>
          <div className="mt-2.5 flex gap-2.5">
            {photos.map((file) => (
              <img
                key={file}
                src={asset(`/images/about/photos/${file}.jpg`)}
                alt=""
                width={147}
                height={132}
              />
            ))}
          </div>
          <div className="mt-2.5 font-figtree text-xl leading-[30px] font-medium">
            {lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </section>
        <dl className="flex flex-col gap-2.5 font-azeret text-lg leading-[30px] sm:text-2xl sm:leading-[30px]">
          {site.currently.map(({ label, value }) => (
            <div key={label}>
              <dt className="inline font-extrabold">{label}: </dt>
              <dd className="inline">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

/** Six numbered photos on a zebra print, dimmed by the black behind it. */
function Photos() {
  return (
    <section
      aria-label="Photos"
      className="relative flex min-h-svh flex-col justify-center bg-black text-white"
    >
      <img
        src={asset('/images/about/zebra.webp')}
        alt=""
        className="absolute inset-0 size-full object-cover opacity-80"
      />
      <ol className="relative mx-auto grid w-full max-w-[1153px] grid-cols-2 gap-x-5 gap-y-8 px-5 pt-[39px] pb-[54px] lg:pb-[78px] font-figtree text-xl leading-[30px] font-light lg:grid-cols-3 lg:gap-x-[60px] lg:gap-y-10">
        {site.photos.map(({ file, alt }, index) => (
          <li key={file}>
            <img
              src={asset(`/images/about/photos/${file}.jpg`)}
              alt={alt}
              width={992}
              height={891}
              loading="lazy"
              className="mb-2.5 h-auto w-full"
            />
            {String(index + 1).padStart(2, '0')}
          </li>
        ))}
      </ol>
    </section>
  )
}
