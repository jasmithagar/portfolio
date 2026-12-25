import { Link } from 'react-router'
import { useLocation } from 'react-router'
const links = [
  { href: '/work', label: 'work', match: (p) => p.startsWith('/work') },
  { href: '/#about', label: 'about', match: () => false },
  { href: '/contact', label: 'contact', match: (p) => p === '/contact' },
]
/** Use tone="light" for black text on a light bar. */
export default function Navbar({
  variant = 'page',
  background = 'bg-black',
  tone = 'dark',
}) {
  const { pathname } = useLocation()
  const isHome = variant === 'home'
  const light = tone === 'light'
  return (
    <header
      className={
        isHome
          ? 'absolute inset-x-0 top-0 z-10 px-3 pt-3 sm:px-[27px] sm:pt-[21px]'
          : 'px-3 pt-3 sm:px-6 sm:pt-[11.5px]'
      }
    >
      <nav
        aria-label="Main"
        className={`mx-auto flex items-center justify-between rounded-full ${background} pr-2 pl-4 ${isHome ? 'h-16 max-w-[1386px] sm:h-20 sm:pr-4 sm:pl-[60px]' : 'h-14 max-w-[1232px] sm:h-[71px] sm:pr-10 sm:pl-12'}`}
      >
        <Link
          to="/"
          className={`font-script leading-none ${light ? 'text-black' : 'text-white'} ${isHome ? 'text-[28px] sm:text-4xl' : 'text-[28px] sm:text-[42.667px]'}`}
        >
          jasmitha
        </Link>
        <ul
          className={`flex items-center font-azeret ${light ? 'text-black' : 'text-white'} ${isHome ? 'gap-0 text-sm sm:gap-2 sm:text-base' : 'gap-0 text-sm sm:gap-4 sm:text-[21.333px]'}`}
        >
          {links.map((link) => {
            const active = link.match(pathname)
            return (
              <li key={link.href}>
                <Link
                  to={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`block rounded-full border px-2 py-1 max-[350px]:px-1 transition-colors sm:px-4 ${
                    active
                      ? 'border-current'
                      : `border-transparent ${light ? 'hover:border-black/50' : 'hover:border-white/50'}`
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
