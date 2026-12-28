import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Footer from './Footer'
import Navbar from './Navbar'

/** Scrolls to the #hash target after navigation, or to the top for a new page. */
function useScrollOnNavigate() {
  // key changes on every click, so repeating a link scrolls back to its target.
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash, key])
}

export default function PageShell({ children, background, footerTone, navShadow }) {
  useScrollOnNavigate()
  return (
    <div className={`relative flex min-h-screen flex-1 flex-col ${background}`}>
      <Navbar shadow={navShadow} />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer tone={footerTone} />
    </div>
  )
}
