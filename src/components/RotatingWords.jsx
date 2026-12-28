import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { asset } from '@/lib/asset'
import { site } from '@/lib/site'

const SECONDS_PER_WORD = 10

/**
 * The big words that say what Jasmitha is up to, one at a time. Sized in --w,
 * one pixel of the Figma frame, which the parent sets through className. The
 * box is as tall as the longest entry, so nothing below it moves.
 */
export default function RotatingWords({ className }) {
  const root = useRef(null)

  useEffect(() => {
    const media = gsap.matchMedia(root)
    media.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduced: '(prefers-reduced-motion: reduce)',
      },
      ({ conditions }) => {
        const words = gsap.utils.toArray('[data-word]')
        const duration = conditions.motion ? 0.6 : 0
        const y = conditions.motion ? 24 : 0
        const wait = SECONDS_PER_WORD - 2 * duration
        let step
        // Each change is scheduled by GSAP once the last one is done. A timer
        // would keep running in a background tab, where animations are paused,
        // and the words would pile up on top of each other.
        const showNext = (index) => {
          const next = (index + 1) % words.length
          step = gsap
            .timeline({ delay: wait, onComplete: () => showNext(next) })
            .to(words[index], { autoAlpha: 0, y: -y, duration, ease: 'power2.in' })
            .set(words[next], { y })
            .to(words[next], { autoAlpha: 1, y: 0, duration, ease: 'power2.out' })
        }
        gsap.set(words, { autoAlpha: 0, y: 0 })
        gsap.set(words[0], { autoAlpha: 1 })
        showNext(0)
        return () => step.kill()
      },
    )
    return () => media.revert()
  }, [])

  return (
    <div ref={root} className={`relative h-[calc(250*var(--w))] ${className}`}>
      <p className="sr-only">
        {site.upTo.map(({ label }) => label).join(', ')}
      </p>
      {site.upTo.map(({ file, width }, index) => (
        <img
          key={file}
          data-word
          src={asset(`/images/about/up-to/${file}.webp`)}
          alt=""
          style={{ width: `calc(${width} * var(--w))` }}
          className={`absolute top-0 left-0 h-auto max-w-none drop-shadow-[0_4px_4px_rgb(0_0_0/0.25)] ${index === 0 ? '' : 'invisible'}`}
        />
      ))}
    </div>
  )
}
