import { useState } from 'react'
import PhoneScreen from '@/components/PhoneScreen'
import { galleryAreas } from './gallery-data'
export default function RedesignGallery() {
  const [activeId, setActiveId] = useState(galleryAreas[0].id)
  const area = galleryAreas.find((a) => a.id === activeId) ?? galleryAreas[0]
  return (
    <div className="flex flex-col gap-[17px] rounded-[22px] py-[22px] sm:px-[7px]">
      <div
        role="tablist"
        aria-label="App areas"
        className="flex gap-[5px] overflow-x-auto rounded-[25px] bg-black p-1.5"
      >
        {galleryAreas.map((a) => {
          const selected = a.id === area.id
          return (
            <button
              key={a.id}
              type="button"
              role="tab"
              id={`tab-${a.id}`}
              aria-selected={selected}
              aria-controls={`panel-${a.id}`}
              onClick={() => setActiveId(a.id)}
              className={`min-h-11 flex-1 rounded-[19.5px] border px-3 font-figtree text-sm leading-[19px] font-bold whitespace-nowrap text-white transition-colors ${selected ? 'border-white' : 'cursor-pointer border-transparent hover:bg-white/10'}`}
            >
              {a.tab}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${area.id}`}
        aria-labelledby={`tab-${area.id}`}
        className="flex flex-col gap-[17px]"
      >
        <div className="flex flex-col gap-[5px]">
          <p className="font-figtree text-xs leading-4 font-extrabold whitespace-pre-wrap text-mauve-soft">
            {area.eyebrow}
          </p>
          <h3 className="font-figtree text-[24px] leading-[1.3] font-extrabold text-ink sm:text-[28px] sm:leading-[37px]">
            {area.title}
          </h3>
          <p className="font-figtree text-base leading-[21px] text-mauve-soft">
            {area.body}
          </p>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-2">
          {area.screens.map((screen, i) => (
            <div
              key={screen.label}
              className="flex flex-1 items-center gap-2.5"
            >
              <figure
                className={`flex min-w-[190px] flex-1 flex-col items-center gap-2 rounded-[14px] p-2.5 ${screen.stage === 'before' ? 'bg-[#ebdcf5]' : 'bg-white'}`}
              >
                <p className="font-figtree text-[11px] leading-[15px] font-extrabold text-mauve-soft uppercase">
                  {screen.stage}
                </p>
                <PhoneScreen
                  src={screen.src}
                  video={screen.video}
                  alt={`${screen.label} screen`}
                />
                <figcaption className="text-center font-figtree text-[13px] leading-[17px] font-bold text-ink">
                  {screen.label}
                </figcaption>
              </figure>
              {screen.stage === 'before' && i < area.screens.length - 1 ? (
                <span aria-hidden="true" className="shrink-0 text-xl text-ink">
                  →
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <div className="grid gap-[9px] sm:grid-flow-col sm:auto-cols-fr">
          {area.hmw.map((item) => (
            <div
              key={item.title}
              className="flex min-h-[94px] flex-col gap-[5px] rounded-xl bg-[#f0dffe] p-3"
            >
              <p className="font-figtree text-[13px] leading-[17px] font-extrabold text-ink">
                {item.title}
              </p>
              <p className="font-figtree text-sm leading-[19px] text-mauve-soft">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
