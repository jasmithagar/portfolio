import { useState } from 'react'
import TabBar from '@/components/case-study/TabBar'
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
    <div>
      <TabBar
        label="Low-fi designs"
        tabs={lowFis}
        activeId={activeId}
        onChange={setActiveId}
      />
      {lowFis.map(({ id, alt }) => (
        <div
          key={id}
          role="tabpanel"
          id={`panel-${id}`}
          aria-labelledby={`tab-${id}`}
          hidden={id !== activeId}
          className="mt-3.5 rounded-xl bg-lilac p-3"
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
