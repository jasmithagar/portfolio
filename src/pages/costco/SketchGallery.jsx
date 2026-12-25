import { useState } from 'react'
import TabBar from '@/components/case-study/TabBar'

const sketches = [
  {
    id: 'paper-sketch-1',
    label: 'paper sketch #1',
    title: 'Paper sketch · First screen',
    body: 'Reduced repeat links and grouped savings and featured content.',
    src: '/images/costco/paper-sketch-first-screen.png',
    alt: 'Hand-drawn wireframes of the Costco landing page, with notes on what to move, group and keep',
  },
  {
    id: 'paper-sketch-2',
    label: 'paper sketch #2',
    title: 'Paper sketch · Scrolled view',
    body: 'Explored where to place brand, deals, and editorial modules.',
    src: '/images/costco/paper-sketch-scrolled-view.png',
    alt: 'Hand-drawn wireframe of the landing page after scrolling, with notes on each module',
  },
  {
    id: 'costco-low-fi',
    label: 'low-fi',
    title: 'Low-fi · Landing page',
    body: 'Tested the hierarchy with consistent cards and department tiles.',
    src: '/images/costco/low-fi-landing-page.png',
    alt: 'Gray low-fi of the landing page with search, savings links, product cards and department tiles',
  },
]

/** Tabs that switch between the two paper sketches and the low-fi. */
export default function SketchGallery() {
  const [activeId, setActiveId] = useState(sketches[0].id)
  return (
    <div>
      <TabBar
        label="Paper prototypes and low-fi"
        tabs={sketches}
        activeId={activeId}
        onChange={setActiveId}
        tone="sky"
      />
      {sketches.map(({ id, title, body, src, alt }) => (
        <figure
          key={id}
          role="tabpanel"
          id={`panel-${id}`}
          aria-labelledby={`tab-${id}`}
          hidden={id !== activeId}
          className="mt-3.5 rounded-xl bg-sky p-3 font-azeret text-cocoa"
        >
          <div className="flex h-[440px] justify-center rounded-lg bg-white p-5 sm:h-[660px]">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="h-full max-w-full object-contain"
            />
          </div>
          <figcaption className="mt-3 text-base leading-[21px]">
            <p className="font-bold">{title}</p>
            <p className="mt-2 font-medium">{body}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
