import { useState } from 'react'
import TabBar from '@/components/case-study/TabBar'
// A tab with more than one view gets buttons that switch between its views.
const tabs = [
  {
    id: 'team-inbox',
    label: 'inbox',
    designer: 'Maddie Moore',
    views: [
      {
        title: 'Inbox',
        image: 'team-inbox.png',
        alt: 'Redesigned Todoist inbox, with tasks grouped by project and Select and Filter buttons at the top',
        body: 'Users can select several tasks and review their selection before changing labels. Tasks are grouped by project, and a single filter panel makes labels easier to find.',
        questions: 'HMW #01, #02, #03',
      },
    ],
  },
  {
    id: 'team-today-upcoming',
    label: 'today + upcoming',
    designer: 'Julia Vogrich',
    views: [
      {
        title: 'Today',
        image: 'team-today.png',
        alt: 'Redesigned Today page, with color-coded project labels and an undo bar for a completed task',
        body: 'Tasks have color-coded project labels and can be viewed as a list or a board. After completing a task, users can undo it or open their history from a bar that stays until they dismiss it.',
        questions: 'HMW #02, #03',
      },
      {
        title: 'Upcoming',
        image: 'team-upcoming.png',
        alt: 'Redesigned Upcoming page, with the full week across the top and undated tasks in a side panel',
        body: 'The full week is visible at once, with dots in each project’s color under each day. Users can switch between list, board, and calendar views, and drag undated tasks onto a day to schedule them.',
        questions: 'HMW #01',
      },
    ],
  },
  {
    id: 'team-projects',
    label: 'projects',
    designer: 'Suyi Jiang',
    views: [
      {
        title: 'Projects',
        image: 'team-projects.png',
        alt: 'Redesigned project page in calendar view, with undated tasks listed beside the month',
        body: 'Users can switch between list, board, and calendar views, and drag undated tasks onto a day to schedule them.',
        questions: 'HMW #02, #03',
      },
    ],
  },
  {
    id: 'team-workspaces',
    label: 'workspaces',
    designer: 'Megan Tran',
    views: [
      {
        title: 'Workspaces',
        image: 'team-workspaces.png',
        alt: 'Redesigned workspace page with the People window open, showing the email invite field and Copy Link button',
        body: 'Folders collapse in the sidebar, and search, filter, sort, and add are now in one place. Inviting people by email takes fewer steps, and the invite link can be copied from the same window.',
        questions: 'HMW #01, #02, #03',
      },
    ],
  },
]
function ViewButtons({ views, active, onChange }) {
  return (
    <div className="flex gap-2">
      {views.map(({ title }, i) => (
        <button
          key={title}
          type="button"
          aria-pressed={i === active}
          onClick={() => onChange(i)}
          className={`rounded-[14.5px] border px-3.5 py-1 text-sm leading-[19px] font-bold outline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-aubergine ${i === active ? 'border-aubergine-soft bg-aubergine-soft text-white' : 'cursor-pointer border-aubergine hover:bg-aubergine/10'}`}
        >
          {title}
        </button>
      ))}
    </div>
  )
}
function TeamPanel({ tab, hidden }) {
  const [active, setActive] = useState(0)
  const { id, designer, views } = tab
  const view = views[active]
  return (
    <div
      role="tabpanel"
      id={`panel-${id}`}
      aria-labelledby={`tab-${id}`}
      hidden={hidden}
      className="mt-3.5 rounded-xl bg-lilac p-3 font-azeret text-aubergine lg:min-h-[734px]"
    >
      <img
        key={view.image}
        src={`/images/todoist/${view.image}`}
        alt={view.alt}
        width={2000}
        height={1379}
        loading="lazy"
        className="h-auto w-full rounded-lg"
      />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        {views.length > 1 ? (
          <ViewButtons views={views} active={active} onChange={setActive} />
        ) : (
          <h4 className="text-base leading-[21px] font-bold">{view.title}</h4>
        )}
        <p className="text-sm leading-[19px]">Designed by {designer}</p>
      </div>
      <p className="mt-2 text-base leading-[21px] font-medium">{view.body}</p>
      <p className="mt-2 text-sm leading-[19px] font-bold text-mauve">
        {view.questions}
      </p>
    </div>
  )
}
/** Tabs that show one teammate's redesigned page at a time. */
export default function TeamGallery() {
  const [activeId, setActiveId] = useState(tabs[0].id)
  return (
    <div>
      <TabBar
        label="What my team designed"
        tabs={tabs}
        activeId={activeId}
        onChange={setActiveId}
      />
      {tabs.map((tab) => (
        <TeamPanel key={tab.id} tab={tab} hidden={tab.id !== activeId} />
      ))}
    </div>
  )
}
