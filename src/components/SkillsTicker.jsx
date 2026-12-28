import { Fragment, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { asset } from '@/lib/asset'
import { site } from '@/lib/site'

// How long a logo stays after a finger lifts, so a tap has time to be seen.
const TAP_SECONDS = 1.2

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function showLogo(skill) {
  gsap.fromTo(
    skill.querySelector('[data-logo]'),
    { autoAlpha: 0, scale: 0.3, y: 30, rotation: -20 },
    {
      autoAlpha: 1,
      scale: 1,
      y: 0,
      rotation: 0,
      duration: reducedMotion() ? 0 : 0.6,
      ease: 'back.out(2.5)',
      overwrite: true,
    },
  )
}

function hideLogo(skill) {
  gsap.to(skill.querySelector('[data-logo]'), {
    autoAlpha: 0,
    scale: 0.6,
    y: 16,
    duration: reducedMotion() ? 0 : 0.2,
    ease: 'power2.in',
    overwrite: true,
  })
}

/** A skill with a logo. ::before widens the hover area to halfway into each gap. */
function Skill({ name, logo, bare }) {
  const tile = bare
    ? 'drop-shadow-[0_4px_6px_rgb(0_0_0/0.25)]'
    : 'rounded-[19px] bg-white p-4 shadow-[0_4px_12px_rgb(0_0_0/0.25)]'
  return (
    <span
      data-skill
      className="relative inline-block before:absolute before:-inset-x-[0.9em] before:-inset-y-[23px]"
    >
      {name}
      <span
        data-logo
        className={`pointer-events-none invisible absolute bottom-full left-1/2 -ml-10 mb-4 flex size-20 origin-bottom items-center justify-center ${tile}`}
      >
        <img
          src={asset(`/images/logos/${logo}`)}
          alt=""
          className="size-full object-contain"
        />
      </span>
    </span>
  )
}

/**
 * A looping row of skills that never stops. The skill under the pointer pops
 * its logo up above it, if it has one.
 */
export default function SkillsTicker() {
  const row = useRef(null)
  const pointer = useRef(null)
  const tapTimer = useRef(null)

  // The words slide under a still pointer, which fires no pointer events, so
  // this looks up the word below the pointer on every frame.
  useEffect(() => {
    let active = null
    const update = () => {
      let skill = null
      if (pointer.current) {
        const { x, y } = pointer.current
        const target = document.elementFromPoint(x, y)?.closest('[data-skill]')
        if (target && row.current.contains(target)) skill = target
      }
      if (skill === active) return
      if (active) hideLogo(active)
      if (skill) showLogo(skill)
      active = skill
    }
    gsap.ticker.add(update)
    return () => {
      gsap.ticker.remove(update)
      clearTimeout(tapTimer.current)
    }
  }, [])

  function trackPointer(event) {
    clearTimeout(tapTimer.current)
    pointer.current = { x: event.clientX, y: event.clientY }
  }

  function releasePointer(event) {
    clearTimeout(tapTimer.current)
    if (event.pointerType === 'mouse') {
      pointer.current = null
      return
    }
    tapTimer.current = setTimeout(() => {
      pointer.current = null
    }, TAP_SECONDS * 1000)
  }

  return (
    <section
      aria-label="Skills and interests"
      className="relative overflow-x-clip border border-white bg-sky py-[23px]"
    >
      <p className="sr-only">
        {site.skills.map(({ name }) => name).join(', ')}
      </p>
      <div
        ref={row}
        aria-hidden="true"
        onPointerDown={trackPointer}
        onPointerMove={trackPointer}
        onPointerLeave={releasePointer}
        className="flex w-max animate-ticker cursor-default"
      >
        {[0, 1].map((copy) => (
          <span
            key={copy}
            className="pl-[27px] font-azeret text-xl leading-[1.55] whitespace-pre text-cocoa-soft sm:text-2xl"
          >
            {site.skills.map(({ name, logo, bare }, index) => (
              <Fragment key={name}>
                {index > 0 && ' · '}
                {logo ? <Skill name={name} logo={logo} bare={bare} /> : name}
              </Fragment>
            ))}{' '}
            ·
          </span>
        ))}
      </div>
    </section>
  )
}
