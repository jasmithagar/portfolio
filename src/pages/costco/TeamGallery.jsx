import { useState } from 'react'
import TabBar from '@/components/case-study/TabBar'
import { teamAreas } from './gallery-data'
import ScreenRow from './ScreenRow'

/** Tabs that show one area of the app that teammates redesigned at a time. */
export default function TeamGallery() {
  const [activeId, setActiveId] = useState(teamAreas[0].id)
  const area = teamAreas.find(({ id }) => id === activeId)
  return (
    <div>
      <TabBar
        label="What my team designed"
        tabs={teamAreas}
        activeId={activeId}
        onChange={setActiveId}
        tone="sky"
      />
      {teamAreas.map(({ id }) => (
        <div
          key={id}
          role="tabpanel"
          id={`panel-${id}`}
          aria-labelledby={`tab-${id}`}
          hidden={id !== activeId}
          className="mt-3.5 rounded-xl bg-sky p-3 font-azeret text-cocoa lg:min-h-[690px]"
        >
          {id === activeId ? <AreaDetails area={area} /> : null}
        </div>
      ))}
    </div>
  )
}

function AreaDetails({ area }) {
  return (
    <>
      <div className="rounded-lg bg-cocoa p-5">
        <ScreenRow screens={area.screens} />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h4 className="text-base leading-[21px] font-bold">{area.title}</h4>
        <p className="text-sm leading-[17px]">Designed by {area.designer}</p>
      </div>
      <p className="mt-3 text-base leading-[21px] font-medium">{area.body}</p>
      <ul className="mt-3 grid gap-4 text-sm leading-[17px] sm:auto-cols-fr sm:grid-flow-col">
        {area.hmw.map(({ title, body }) => (
          <li key={title}>
            <h5 className="font-bold text-navy">{title}</h5>
            <p className="mt-1">{body}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
