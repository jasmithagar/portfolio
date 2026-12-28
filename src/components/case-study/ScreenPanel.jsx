const columnClasses = {
  1: '',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
}

/** Light blue panel of captioned screenshots, all cropped to the same shape. */
export default function ScreenPanel({
  screens,
  aspect,
  columns = 2,
  className = '',
}) {
  return (
    <ul
      className={`grid gap-x-[11px] gap-y-[18px] rounded-xl bg-sky px-3 pt-3 pb-3.5 ${columnClasses[columns]} ${className}`}
    >
      {screens.map(({ src, alt, label }) => (
        <li key={src}>
          <figure>
            <img
              src={src}
              alt={alt}
              loading="lazy"
              style={{ aspectRatio: aspect }}
              className="w-full rounded-lg object-cover"
            />
            <figcaption className="mt-2 font-azeret text-sm leading-[17px] font-bold text-cocoa">
              {label}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}
