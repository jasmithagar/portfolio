const tones = {
  lilac: {
    bar: 'bg-lilac',
    selected: 'bg-aubergine-soft text-white',
    idle: 'text-aubergine hover:bg-aubergine/10',
  },
  sky: {
    bar: 'bg-sky',
    selected: 'bg-cocoa text-white',
    idle: 'text-cocoa hover:bg-cocoa/10',
  },
}
/**
 * Pill of tabs. Each tab controls the panel with id `panel-<tab id>`.
 * The arrow, Home and End keys move between tabs.
 */
export default function TabBar({
  label,
  tabs,
  activeId,
  onChange,
  tone = 'lilac',
}) {
  const colors = tones[tone]
  const handleKeyDown = (event) => {
    const current = tabs.findIndex((tab) => tab.id === activeId)
    const target = {
      ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: (current - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key]
    if (target === undefined) return
    event.preventDefault()
    onChange(tabs[target].id)
    event.currentTarget.children[target].focus()
  }
  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className={`mx-auto flex w-fit max-w-full gap-[5px] overflow-x-auto rounded-[25px] p-1.5 max-sm:gap-0.5 ${colors.bar}`}
    >
      {tabs.map((tab) => {
        const selected = tab.id === activeId
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`panel-${tab.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={`min-h-11 shrink-0 rounded-[19px] px-2 font-figtree text-xs leading-[19px] font-bold whitespace-nowrap -outline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-white sm:px-7 sm:text-base ${selected ? colors.selected : `cursor-pointer ${colors.idle}`}`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
