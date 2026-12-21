import { useEffect, useRef } from 'react'
import PhoneScreen from '@/components/PhoneScreen'
const screens = [
  {
    src: '/images/costco/whats-new.png',
    alt: 'Redesigned Costco landing page with What’s New up front',
  },
  {
    src: '/images/costco/selected-for-you.png',
    alt: 'Redesigned Costco landing page, scrolled',
  },
  {
    src: '/images/costco/department-browsing.png',
    alt: 'Redesigned department browsing screen',
  },
  { src: '/images/costco/hero-4.png', alt: 'Redesigned Costco app screen' },
]
/** Opening row of app screens that grows as the reader scrolls into the case study. */
export default function GrowingScreens() {
  const rowRef = useRef(null)
  useEffect(() => {
    const row = rowRef.current
    if (!row || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    let frame = 0
    const update = () => {
      frame = 0
      // 0 when the row enters the bottom of the screen, 1 once it reaches the top.
      const top = row.parentElement.getBoundingClientRect().top
      const progress = Math.min(Math.max(1 - top / window.innerHeight, 0), 1)
      row.style.transform = `scale(${1 + progress * 0.12})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <div className="overflow-hidden px-5 py-[31px] sm:px-[87px]">
      <div
        ref={rowRef}
        className="mx-auto flex max-w-[1070px] origin-top snap-x gap-4 overflow-x-auto will-change-transform sm:justify-center sm:gap-[34px] sm:overflow-visible"
      >
        {screens.map((screen) => (
          <PhoneScreen
            key={screen.src}
            src={screen.src}
            alt={screen.alt}
            className="w-[60vw] snap-center rounded-[30px] sm:w-[22%] sm:max-w-[242px]"
          />
        ))}
      </div>
    </div>
  )
}
