import { mainLinks, site } from '@/lib/site'
import NavLink from './NavLink'

const tones = {
  dark: { bar: 'bg-black', heading: 'text-sky', muted: 'text-ash' },
  sky: { bar: 'bg-sky', heading: 'text-[#002332]', muted: 'text-[#515151]' },
}
const linkClass = 'uppercase underline-offset-4 hover:underline'

function LinkColumn({ title, headingClass, children }) {
  return (
    <div className="flex flex-col gap-3.5">
      <h2
        className={`font-figtree text-base leading-[19px] font-bold ${headingClass}`}
      >
        {title}
      </h2>
      <ul className="flex flex-col gap-3.5 font-azeret text-base leading-[19px]">
        {children}
      </ul>
    </div>
  )
}
/** Use tone="sky" for the light blue footer. */
export default function Footer({ tone = 'dark' }) {
  const { bar, heading, muted } = tones[tone]
  const { email, linkedin } = site.contact
  return (
    <footer className={`border-t border-white ${bar}`}>
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 px-5 py-12 sm:flex-row sm:px-[42px]">
        <div className="flex flex-col justify-between gap-6 sm:min-h-[117px]">
          <p className="font-figtree text-[28px] leading-[34px] font-bold text-white">
            {site.footerTagline}
          </p>
          <p className={`font-azeret text-xs leading-[14px] ${muted}`}>
            © {site.name}, {site.year}
          </p>
        </div>
        <div className={`flex gap-14 sm:gap-[84px] ${muted}`}>
          <LinkColumn title="CONTACT" headingClass={heading}>
            <li>
              <a href={`mailto:${email}`} className={linkClass}>
                email
              </a>
            </li>
            <li>
              <a
                href={linkedin.href}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                LinkedIn
              </a>
            </li>
          </LinkColumn>
          <LinkColumn title="NAVIGATION" headingClass={heading}>
            {mainLinks.map((link) => (
              <li key={link.label}>
                <NavLink link={link} className={linkClass} />
              </li>
            ))}
          </LinkColumn>
        </div>
      </div>
    </footer>
  )
}
