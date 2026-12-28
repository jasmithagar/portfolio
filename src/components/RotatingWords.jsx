import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { asset } from '@/lib/asset'
import { site } from '@/lib/site'

const SECONDS_PER_WORD = 20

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
        let current = 0
        const showNext = () => {
          gsap.to(words[current], { autoAlpha: 0, y: -y, duration, ease: 'power2.in' })
          current = (current + 1) % words.length
          gsap.fromTo(
            words[current],
            { autoAlpha: 0, y },
            { autoAlpha: 1, y: 0, duration, delay: duration, ease: 'power2.out' },
          )
        }
        const timer = setInterval(showNext, SECONDS_PER_WORD * 1000)
        return () => clearInterval(timer)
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
