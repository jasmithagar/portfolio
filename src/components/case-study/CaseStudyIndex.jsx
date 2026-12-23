import { useEffect, useState } from 'react'
/**
 * Sticky "In this case study" index. Each diamond fills in once the reader has
 * scrolled to its chapter. Use tone="dark" on dark page backgrounds.
 */
export default function CaseStudyIndex({
  sections,
  tone = 'light',
  className = 'top-[234px]',
}) {
  const muted = tone === 'dark' ? 'text-white' : 'text-mauve'
  const strong = tone === 'dark' ? 'text-white' : 'text-ink'
  const [reached, setReached] = useState(0)
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4
      let count = 0
      for (const section of sections) {
        const el = document.getElementById(section.id)
        if (el && el.getBoundingClientRect().top <= line) count += 1
      }
      setReached(Math.max(count, 1))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sections])
  return (
    <nav
      aria-label="In this case study"
      className={`sticky flex w-48 flex-col gap-4 ${className}`}
    >
      <p className={`font-figtree text-xs leading-[17px] font-extrabold ${muted}`}>
        IN THIS CASE STUDY
      </p>
      <ul className="flex flex-col gap-4">
        {sections.map((section, i) => {
          const filled = i < reached
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={i === reached - 1 ? 'location' : undefined}
                className="flex items-center gap-2.5 font-figtree font-bold hover:underline"
              >
                <span
                  aria-hidden="true"
                  className={`text-[15px] leading-[21px] ${muted}`}
                >
                  {filled ? '◆' : '◇'}
                </span>
                <span className={`text-base leading-[23px] ${strong}`}>
                  {section.label}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
