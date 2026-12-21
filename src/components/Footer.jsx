import { site } from '@/lib/site'
export default function Footer({ variant = 'page' }) {
  const isHome = variant === 'home'
  return (
    <footer
      className={`flex items-center justify-between gap-4 border-t border-white bg-black font-anon leading-6 text-white ${isHome ? 'h-[72px] px-5 text-base sm:px-8 sm:text-[19px]' : 'h-16 px-5 text-base sm:px-6 sm:text-lg'}`}
    >
      <p>
        {site.name} {site.year}
      </p>
      <p className="text-right">{site.footerTagline}</p>
    </footer>
  )
}
