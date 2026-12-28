import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { asset } from '@/lib/asset'

// Seconds for a column to move past all of its photos once.
const LOOP_SECONDS = 40

// The left column moves up and the right one moves down. The left one sits
// higher, so its first photo is cut off when the page opens.
const columns = [
  {
    direction: 'up',
    className: 'right-[calc(295*var(--u))] top-[calc(-118*var(--u))]',
    photos: [
      { file: 'concert', alt: 'A band on stage, seen from the crowd' },
      { file: 'plane-window', alt: 'Clouds at sunset through a plane window' },
      { file: 'palm-trees', alt: 'A row of palm trees under a blue sky' },
    ],
  },
  {
    direction: 'down',
    className: 'right-[calc(11*var(--u))] top-[calc(57*var(--u))]',
    photos: [
      { file: 'matcha', alt: 'Two iced strawberry matcha drinks' },
      { file: 'gowns', alt: 'Draped gowns on mannequins in a museum' },
      { file: 'flat-lay', alt: 'An iced matcha, sunglasses and lip gloss on a table' },
    ],
  },
]

/**
 * Two columns of photos that scroll in an endless loop, in opposite directions.
 * Each holds its photos twice, so moving by half its height ends on the same
 * picture it started from. Sized in --u, which the parent sets.
 */
export default function PhotoColumns() {
  const root = useRef(null)
  const loop = useRef(null)

  useEffect(() => {
    const media = gsap.matchMedia(root)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({
        repeat: -1,
        defaults: { duration: LOOP_SECONDS, ease: 'none' },
      })
      timeline.fromTo('[data-direction="up"]', { yPercent: 0 }, { yPercent: -50 }, 0)
      timeline.fromTo('[data-direction="down"]', { yPercent: -50 }, { yPercent: 0 }, 0)
      loop.current = timeline
      return () => {
        gsap.killTweensOf(timeline)
        loop.current = null
      }
    })
    return () => media.revert()
  }, [])

  // Eases to a stop and back. Mouse only, since a tap would leave it paused.
  function setSpeed(event, timeScale) {
    if (event.pointerType !== 'mouse' || !loop.current) return
    gsap.to(loop.current, { timeScale, duration: 0.4, overwrite: true })
  }

  return (
    <div
      ref={root}
      onPointerEnter={(event) => setSpeed(event, 0)}
      onPointerLeave={(event) => setSpeed(event, 1)}
      className="absolute inset-y-0 right-0 w-[calc(572*var(--u))]"
    >
      {columns.map(({ direction, className, photos }) => (
        <div
          key={direction}
          data-direction={direction}
          className={`absolute w-[calc(264*var(--u))] will-change-transform ${className}`}
        >
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1 || undefined}>
              {photos.map(({ file, alt }) => (
                <img
                  key={file}
                  src={asset(`/images/about/photos/${file}.jpg`)}
                  alt={copy === 0 ? alt : ''}
                  width={792}
                  height={951}
                  className="mb-[calc(17*var(--u))] h-auto w-full"
                />
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
