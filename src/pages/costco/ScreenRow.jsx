import PhoneScreen from '@/components/PhoneScreen'

/** Row of labeled before and after phone screens. It scrolls sideways when it doesn't fit. */
export default function ScreenRow({ screens }) {
  return (
    <div
      role="region"
      aria-label="App screens"
      tabIndex={0}
      className="overflow-x-auto font-azeret focus-visible:outline-2 focus-visible:outline-white"
    >
      <ul className="mx-auto flex w-max gap-5">
        {screens.map(({ label, note, stage, src, video, aspect }) => (
          <li
            key={label}
            className="flex w-[182px] flex-col items-center gap-3 text-center"
          >
            <p className="text-xs leading-[14px] font-bold text-sky uppercase">
              {stage}
            </p>
            <PhoneScreen
              src={src}
              video={video}
              alt={`${label} screen`}
              aspect={aspect}
            />
            <p className="text-[13px] leading-4 font-bold text-white">
              {label}
              {note && <span className="block">{note}</span>}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
