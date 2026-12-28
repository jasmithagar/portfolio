import { Link } from 'react-router'
import { asset } from '@/lib/asset'

/**
 * A main link: a page on this site, or a file in /public that opens in a new tab.
 * Without an address yet, it shows as a link that can't be clicked.
 */
export default function NavLink({ link, className, ...props }) {
  if (!link.href) {
    return (
      <a role="link" aria-disabled="true" className={className} {...props}>
        {link.label}
      </a>
    )
  }
  if (link.newTab) {
    return (
      <a
        href={asset(link.href)}
        target="_blank"
        rel="noreferrer"
        className={className}
        {...props}
      >
        {link.label}
      </a>
    )
  }
  return (
    <Link to={link.href} className={className} {...props}>
      {link.label}
    </Link>
  )
}
