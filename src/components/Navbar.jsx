import { Link, useLocation } from 'react-router'
import { mainLinks, site } from '@/lib/site'
import { asset } from '@/lib/asset'
import NavLink from './NavLink'

export default function Navbar({ shadow = false }) {
  const { pathname } = useLocation()
  return (
    <header className={`relative z-10 bg-sky font-azeret text-black ${shadow ? 'shadow-[0_4px_4px_rgb(0_0_0/0.25)]' : ''}`}>
      <nav
        aria-label="Main"
        className="mx-auto flex h-[71px] max-w-[1440px] items-center justify-between gap-4 pr-5 pl-5 sm:pr-[38px] sm:pl-[21px]"
      >
        <Link
          to="/"
          className="shrink-0 transition-opacity hover:opacity-70"
        >
          <img
            src={asset('/images/monogram.webp')}
            alt={`${site.name}, home`}
            width={85}
            height={53}
          />
        </Link>
        <ul className="flex items-center gap-5 text-[14.2px] sm:gap-[38px]">
          {mainLinks.map((link) => (
            <li key={link.label}>
              <NavLink
                link={link}
                aria-current={pathname === link.href ? 'page' : undefined}
                className="block py-3 underline-offset-4 hover:underline aria-[current=page]:underline"
              />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
