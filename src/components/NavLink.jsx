import { Link } from 'react-router'

/** A main link: a page on this site, or a file or site that opens in a new tab. */
export default function NavLink({ link, className, ...props }) {
  if (link.newTab) {
    return (
      <a
        href={link.href}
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
