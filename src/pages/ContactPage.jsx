import PageShell from '@/components/PageShell'
import usePageTitle from '@/lib/usePageTitle'
import { site } from '@/lib/site'
import { asset } from '@/lib/asset'
/** Row of scallops drawn with a repeating SVG pattern. */
function ScallopTrim({ direction, id }) {
  const path =
    direction === 'down' ? 'M0 0 Q26.5 14 53 0' : 'M0 10 Q26.5 -4 53 10'
  return (
    <svg
      aria-hidden="true"
      className="block h-[10px] w-full"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={id} width="53" height="10" patternUnits="userSpaceOnUse">
          <path
            d={`${path} ${direction === 'down' ? 'V0Z' : 'V10Z'}`}
            fill="#000"
          />
          <path d={path} fill="none" stroke="#fff" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="10" fill={`url(#${id})`} />
    </svg>
  )
}
function ContactRow({ label, value, href, small }) {
  const valueClass = `font-inter font-medium italic leading-[1.35] text-white break-words ${small ? 'text-lg sm:text-[21.333px]' : 'text-xl sm:text-2xl'}`
  return (
    <div className="flex flex-col gap-2.5 py-4">
      <p className="font-azeret text-[10.667px] leading-[1.35] text-white">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className={`${valueClass} underline-offset-4 hover:underline`}
          {...(href.startsWith('http')
            ? { target: '_blank', rel: 'noreferrer' }
            : {})}
        >
          {value}
        </a>
      ) : (
        <p className={valueClass}>{value}</p>
      )}
    </div>
  )
}
export default function ContactPage() {
  usePageTitle('Contact')
  const { contact } = site
  return (
    <PageShell background="bg-lilac">
      <section className="flex flex-1 items-start justify-center px-4 py-16 sm:py-[110px]">
        <div className="w-full max-w-[800px] overflow-hidden rounded-3xl border-[1.333px] border-white bg-plum">
          <div className="bg-black pt-3 pb-2">
            <h1 className="text-center font-figtree text-[28px] leading-[1.35] font-bold text-white sm:text-[33.778px]">
              Keep in Touch
            </h1>
          </div>
          <ScallopTrim direction="down" id="scallop-top" />
          <div className="divide-y divide-white px-6 pt-4 pb-10 sm:px-[47.5px]">
            <ContactRow
              label="EMAIL"
              value={contact.email}
              href={`mailto:${contact.email}`}
            />
            <ContactRow
              label="LINKEDIN"
              value={contact.linkedin.label}
              href={contact.linkedin.href}
            />
            {contact.resume.href ? (
              <ContactRow
                label="RESUME"
                value={contact.resume.label}
                href={asset(contact.resume.href)}
                small
              />
            ) : null}
          </div>
          <ScallopTrim direction="up" id="scallop-bottom" />
          <div className="h-3 bg-black" />
        </div>
      </section>
    </PageShell>
  )
}
