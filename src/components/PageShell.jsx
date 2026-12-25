import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Footer from './Footer'
import Navbar from './Navbar'

/** Scrolls to the #hash target after navigation, or to the top for a new page. */
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
}

export default function PageShell({
  children,
  background,
  variant = 'page',
  navBackground,
  navTone,
}) {
  useScrollOnNavigate()
  return (
    <div className={`relative flex min-h-screen flex-1 flex-col ${background}`}>
      <Navbar variant={variant} background={navBackground} tone={navTone} />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer variant={variant} />
    </div>
  )
}
