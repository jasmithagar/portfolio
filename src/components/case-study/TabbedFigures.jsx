import { useState } from 'react'
import TabBar from './TabBar'

/**
 * Tabs that show one figure at a time. Set `matted` to center each image on a
 * white background of the same height. `title` and `body` are captions.
 */
export default function TabbedFigures({ label, figures, matted = false }) {
  const [activeId, setActiveId] = useState(figures[0].id)
  return (
    <div>
      <TabBar
        label={label}
        tabs={figures}
        activeId={activeId}
        onChange={setActiveId}
      />
      {figures.map(({ id, src, alt, width, height, title, body }) => {
        const image = (
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            className={
              matted
                ? 'h-full w-auto max-w-full object-contain'
                : 'h-auto w-full rounded-lg'
            }
          />
        )
        return (
          <figure
            key={id}
            role="tabpanel"
            id={`panel-${id}`}
            aria-labelledby={`tab-${id}`}
            hidden={id !== activeId}
            className={`mt-5 rounded-xl bg-sky p-3 font-azeret text-cocoa ${title ? 'pb-4' : ''}`}
          >
            {matted ? (
              <div className="flex aspect-[839/660] items-center justify-center rounded-lg bg-white p-2 sm:p-5">
                {image}
              </div>
            ) : (
              image
            )}
            {title ? (
              <figcaption className="mt-3 text-base leading-[21px]">
                <p className="font-bold">{title}</p>
                {body ? <p className="mt-2 font-medium">{body}</p> : null}
              </figcaption>
            ) : null}
          </figure>
        )
      })}
    </div>
  )
}
