import { useRef } from 'react'
import gsap from 'gsap'
import { asset } from '@/lib/asset'
import { site } from '@/lib/site'

/**
 * Album covers that link to Spotify. Over a cover, the mouse turns into a label
 * with the album's name.
 */
export default function Albums() {
  const label = useRef(null)

  // Centers the label on a point, but keeps all of it on the screen.
  function moveLabel(x, y) {
    const half = label.current.offsetWidth / 2 + 8
    const maxX = document.documentElement.clientWidth - half
    gsap.set(label.current, {
      x: gsap.utils.clamp(half, Math.max(half, maxX), x),
      y,
      xPercent: -50,
      yPercent: -50,
    })
  }

  function showLabel({ title, artist, color }, x, y) {
    label.current.textContent = `${title} by ${artist}`
    label.current.style.backgroundColor = color
    moveLabel(x, y)
    const animate = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    gsap.fromTo(
      label.current,
      { autoAlpha: 1, scale: animate ? 0.3 : 1 },
      { scale: 1, duration: animate ? 0.4 : 0, ease: 'back.out(2)', overwrite: true },
    )
  }

  function hideLabel() {
    gsap.killTweensOf(label.current)
    gsap.set(label.current, { autoAlpha: 0 })
  }

  // With the keyboard there is no mouse to replace, so it sits on the cover.
  function handleFocus(event, album) {
    if (!event.currentTarget.matches(':focus-visible')) return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    showLabel(album, left + width / 2, top + height / 2)
  }

  const isMouse = (event) => event.pointerType === 'mouse'

  return (
    <section className="mx-auto w-full max-w-[1440px] px-2.5 pt-2.5">
      <div className="flex flex-col items-center gap-2.5 border border-black px-2.5 py-[15px]">
        <h2 className="font-figtree text-[32px] leading-[30px] font-extrabold text-[#65001c]">
          spotify
        </h2>
        <ul className="grid w-full max-w-[932px] grid-cols-3 gap-2.5 md:grid-cols-6">
          {site.albums.map((album) => (
            <li key={album.cover}>
              <a
                href={album.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${album.title} by ${album.artist}, on Spotify`}
                onPointerEnter={(event) =>
                  isMouse(event) && showLabel(album, event.clientX, event.clientY)
                }
                onPointerMove={(event) =>
                  isMouse(event) && moveLabel(event.clientX, event.clientY)
                }
                onPointerLeave={hideLabel}
                onFocus={(event) => handleFocus(event, album)}
                onBlur={hideLabel}
                className="block aspect-square cursor-none outline-offset-2 focus-visible:outline-2 focus-visible:outline-black"
              >
                <img
                  src={asset(`/images/about/albums/${album.cover}.jpg`)}
                  alt=""
                  width={450}
                  height={450}
                  className="size-full object-cover"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div
        ref={label}
        aria-hidden="true"
        className="pointer-events-none invisible fixed top-0 left-0 z-50 rounded-full px-3.5 pt-2.5 pb-[15px] font-racing text-base leading-[30px] whitespace-nowrap text-white uppercase"
      />
    </section>
  )
}
