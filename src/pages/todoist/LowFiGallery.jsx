import { useState } from 'react'
const lowFis = [
  {
    id: 'low-fi-1',
    label: 'low-fi #1',
    alt: 'Low-fi of a Todoist project with the Help & Resources menu open, listing Tutorials, Templates, Keyboard Shortcuts, Help Center and YouTube Videos',
  },
  {
    id: 'low-fi-2',
    label: 'low-fi #2',
    alt: 'Low-fi of the Tutorials window, open on the Understand Your Workspace lesson with a video and a miniplayer button',
  },
  {
    id: 'low-fi-3',
    label: 'low-fi #3',
    alt: 'Low-fi of a Todoist project with the tutorial video playing in a miniplayer in the bottom corner',
  },
]
/** Tabs that switch between the three low-fi interfaces. */
export default function LowFiGallery() {
  const [activeId, setActiveId] = useState(lowFis[0].id)
  return (
    <div className="mt-5">
      <div
        role="tablist"
        aria-label="Low-fi designs"
        className="mx-auto flex max-w-[389px] gap-[5px] rounded-[25px] bg-lilac p-1.5"
      >
        {lowFis.map(({ id, label }) => {
          const selected = id === activeId
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={selected}
              aria-controls={`panel-${id}`}
              onClick={() => setActiveId(id)}
              className={`min-h-11 flex-1 rounded-[19px] font-figtree text-base leading-[19px] font-bold whitespace-nowrap outline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-white ${selected ? 'bg-aubergine text-white' : 'cursor-pointer text-aubergine hover:bg-aubergine/10'}`}
            >
              {label}
            </button>
          )
        })}
      </div>
      {lowFis.map(({ id, alt }) => (
        <div
          key={id}
          role="tabpanel"
          id={`panel-${id}`}
          aria-labelledby={`tab-${id}`}
          hidden={id !== activeId}
          className="mx-auto mt-3.5 max-w-[789px]"
        >
          <img
            src={`/images/todoist/${id}.png`}
            alt={alt}
            width={1439}
            height={1024}
            loading="lazy"
            className="h-auto w-full rounded-lg"
          />
        </div>
      ))}
    </div>
  )
}
