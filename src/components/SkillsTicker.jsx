import { Fragment, useRef } from 'react'
import gsap from 'gsap'
import { asset } from '@/lib/asset'
import { site } from '@/lib/site'

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * A looping row of skills. Hovering or tapping a skill pauses the row and pops
 * its logo up above it.
 */
export default function SkillsTicker() {
  const row = useRef(null)

  function showLogo(event) {
    const logo = event.currentTarget.querySelector('[data-logo]')
    row.current.style.animationPlayState = 'paused'
    gsap.killTweensOf(logo)
    if (reducedMotion()) {
      gsap.set(logo, { autoAlpha: 1 })
      return
    }
    gsap.fromTo(
      logo,
      { autoAlpha: 0, scale: 0.3, y: 30, rotation: -20 },
      { autoAlpha: 1, scale: 1, y: 0, rotation: 0, duration: 0.6, ease: 'back.out(2.5)' },
    )
  }

  function hideLogo(event) {
    // A finger lifts right after a tap, so give the logo time to be seen.
    const delay = event.pointerType === 'mouse' ? 0 : 1.2
    const logo = event.currentTarget.querySelector('[data-logo]')
    const resume = () => {
      row.current?.style.removeProperty('animation-play-state')
    }
    if (reducedMotion()) {
      gsap.to(logo, { autoAlpha: 0, duration: 0, delay, onComplete: resume })
      return
    }
    gsap.to(logo, {
      autoAlpha: 0,
      scale: 0.6,
      y: 16,
      duration: 0.2,
      delay,
      ease: 'power2.in',
      onComplete: resume,
    })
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
        className="flex w-max animate-ticker cursor-default hover:[animation-play-state:paused]"
      >
        {[0, 1].map((copy) => (
          <span
            key={copy}
            className="pl-[27px] font-azeret text-xl leading-[1.55] whitespace-pre text-cocoa-soft sm:text-2xl"
          >
            {site.skills.map(({ name, logo }, index) => (
              <Fragment key={name}>
                {index > 0 && ' · '}
                {logo ? (
                  <span
                    onPointerEnter={showLogo}
                    onPointerLeave={hideLogo}
                    className="relative inline-block"
                  >
                    {name}
                    <span
                      data-logo
                      className="pointer-events-none invisible absolute bottom-full left-1/2 -ml-10 mb-4 flex size-20 origin-bottom items-center justify-center rounded-[19px] bg-white p-4 shadow-[0_4px_12px_rgb(0_0_0/0.25)]"
                    >
                      <img
                        src={asset(`/images/logos/${logo}.svg`)}
                        alt=""
                        className="size-full object-contain"
                      />
                    </span>
                  </span>
                ) : (
                  name
                )}
              </Fragment>
            ))}{' '}
            ·
          </span>
        ))}
      </div>
    </section>
  )
}
