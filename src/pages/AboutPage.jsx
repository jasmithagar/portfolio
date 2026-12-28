import PageShell from '@/components/PageShell'
import Albums from '@/components/Albums'
import PhotoColumns from '@/components/PhotoColumns'
import RotatingWords from '@/components/RotatingWords'
import usePageTitle from '@/lib/usePageTitle'
import { site } from '@/lib/site'
import { asset } from '@/lib/asset'

/**
 * From md up, the page is sized in --u, one pixel of the 1280px wide Figma
 * frame, so the lettering and photos keep their proportions.
 */
export default function AboutPage() {
  usePageTitle('About')
  return (
    <PageShell background="bg-sky" navShadow>
      <div className="@container overflow-x-clip">
        <div className="mx-auto max-w-[1440px] [--u:calc(100cqw/600)] md:[--u:min(100cqw/1280,1.125px)]">
          <Intro />
          <UpTo />
        </div>
      </div>
      <Albums />
      <Interests />
    </PageShell>
  )
}

/**
 * The first screen: with the nav bar (71px) it fills the window. On a short
 * window the portrait shrinks, down to a height that still fits the text.
 */
function Intro() {
  return (
    <section className="relative min-h-[calc(100svh-71px)] md:[--h:clamp(max(600*var(--u),480px),100svh-71px,1300*var(--u))] md:h-[var(--h)] md:min-h-0">
      {/* The lettering is a little wider than the page, so its end runs off the
          edge. From md up its top also overlaps the nav bar. */}
      <h1>
        <img
          src={asset('/images/about/title.webp')}
          alt="about me"
          width={1300}
          height={226}
          className="mt-6 ml-[1cqw] h-auto w-[98cqw] max-w-none md:pointer-events-none md:absolute md:top-[calc(-11.6*var(--u))] md:left-[calc(21.5*var(--u))] md:z-20 md:m-0 md:w-[calc(1300*var(--u))]"
        />
      </h1>
      <img
        src={asset('/images/about/portrait.jpg')}
        alt="Jasmitha smiling, in a black button-up shirt"
        width={888}
        height={1411}
        className="mx-auto mt-8 h-auto w-[min(70cqw,355px)] rounded-[50px] md:absolute md:right-[calc(18*var(--u))] md:bottom-[calc(38*var(--u))] md:m-0 md:h-[min(564*var(--u),var(--h)-244*var(--u))] md:w-auto md:rounded-[calc(50*var(--u))]"
      />
      <p className="px-5 py-8 font-figtree text-xl leading-[1.17] text-burgundy md:absolute md:bottom-[calc(58*var(--u))] md:left-[calc(37*var(--u))] md:w-[max(336*var(--u),300px)] md:p-0 md:text-[length:max(24*var(--u),18px)]">
        {site.bio}
      </p>
    </section>
  )
}

function UpTo() {
  return (
    <section className="relative md:h-[calc(725*var(--u))]">
      <h2 className="px-5 pb-6 md:absolute md:top-[calc(31*var(--u))] md:left-[calc(21.5*var(--u))] md:p-0">
        <img
          src={asset('/images/about/up-to/heading.webp')}
          alt="what is jasmitha up to?"
          width={353}
          height={35}
          className="h-auto w-[min(353px,100%)] md:w-[calc(353*var(--u))]"
        />
      </h2>
      <RotatingWords className="mx-5 mb-8 [--w:calc((100cqw-40px)/600)] md:absolute md:top-[calc(91*var(--u))] md:left-[calc(21*var(--u))] md:m-0 md:[--w:var(--u)]" />
      <div className="relative mx-auto h-[calc(725*var(--u))] w-[calc(572*var(--u))] overflow-hidden md:absolute md:inset-y-0 md:right-0 md:mx-0">
        <PhotoColumns />
      </div>
    </section>
  )
}

function Interests() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 pt-[25px] pb-16 font-azeret text-lg leading-[30px] text-black sm:px-[34px] sm:text-2xl sm:leading-[30px]">
      <h2 className="font-extrabold">interests:</h2>
      <dl>
        {site.interests.map(({ label, value }) => (
          <div key={label} className="mt-2.5">
            <dt className="inline font-extrabold">{label}: </dt>
            <dd className="inline">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
