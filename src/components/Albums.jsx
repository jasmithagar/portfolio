import gsap from 'gsap'
import { asset } from '@/lib/asset'
import { site } from '@/lib/site'

function setLabel(event, visible) {
  const animate = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  const label = event.currentTarget.querySelector('[data-label]')
  const text = label.firstChild
  gsap.to(label, { autoAlpha: visible ? 1 : 0, duration: animate ? 0.2 : 0, overwrite: true })
  gsap.to(text, {
    y: visible || !animate ? 0 : 12,
    duration: animate ? 0.4 : 0,
    ease: 'back.out(2.5)',
    overwrite: true,
  })
}

/** Album covers that link to Spotify and say their name on hover or focus. */
export default function Albums() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-2.5 pt-2.5">
      <div className="flex flex-col items-center gap-2.5 border border-black px-2.5 py-[15px]">
        <h2 className="font-figtree text-[32px] leading-[30px] font-extrabold text-[#65001c]">
          spotify
        </h2>
        <ul className="grid w-full max-w-[932px] grid-cols-3 gap-2.5 md:grid-cols-6">
          {site.albums.map(({ title, artist, cover, href }) => (
            <li key={cover}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${title} by ${artist}, on Spotify`}
                onPointerEnter={(event) => setLabel(event, true)}
                onPointerLeave={(event) => setLabel(event, false)}
                onFocus={(event) => setLabel(event, true)}
                onBlur={(event) => setLabel(event, false)}
                className="relative block aspect-square overflow-hidden outline-offset-2 focus-visible:outline-2 focus-visible:outline-black"
              >
                <img
                  src={asset(`/images/about/albums/${cover}.jpg`)}
                  alt=""
                  width={450}
                  height={450}
                  className="size-full object-cover"
                />
                <span
                  data-label
                  aria-hidden="true"
                  className="invisible absolute inset-0 flex items-center justify-center bg-black/75 p-2 text-center font-figtree text-sm leading-tight font-bold text-white opacity-0 lg:text-base lg:leading-tight"
                >
                  <span className="translate-y-3">
                    {title} by {artist}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
