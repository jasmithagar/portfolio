import { Link } from 'react-router'
import { useLocation } from 'react-router'
const links = [
  { href: '/work', label: 'work', match: (p) => p.startsWith('/work') },
  { href: '/#about', label: 'about', match: () => false },
  { href: '/contact', label: 'contact', match: (p) => p === '/contact' },
]
export default function Navbar({ variant = 'page', background = 'bg-black' }) {
  const { pathname } = useLocation()
  const isHome = variant === 'home'
  return (
    <header
      className={
        isHome
          ? 'px-3 pt-3 sm:px-[27px] sm:pt-[13px]'
          : 'px-3 pt-3 sm:px-6 sm:pt-[11.5px]'
      }
    >
      <nav
        aria-label="Main"
        className={`mx-auto flex items-center justify-between rounded-full ${background} pr-2 pl-4 sm:pr-10 sm:pl-12 ${isHome ? 'h-16 max-w-[1386px] sm:h-20' : 'h-14 max-w-[1232px] sm:h-[71px]'}`}
      >
        <Link
          to="/"
          className={`font-script leading-none text-white ${isHome ? 'text-[28px] sm:text-[48px]' : 'text-[28px] sm:text-[42.667px]'}`}
        >
          jasmitha
        </Link>
        <ul
          className={`flex items-center font-azeret text-white ${isHome ? 'gap-0 text-sm sm:gap-5 sm:text-2xl' : 'gap-0 text-sm sm:gap-4 sm:text-[21.333px]'}`}
        >
          {links.map((link) => {
            const active = link.match(pathname)
            return (
              <li key={link.href}>
                <Link
                  to={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`block rounded-full border px-2 py-1 transition-colors sm:px-4 ${
                    active
                      ? 'border-white'
                      : 'border-transparent hover:border-white/50'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
