import { useRef, useState } from 'react'
// Set to false to show the first frame with a play button instead.
const AUTOPLAY = true
/**
 * Screen recording of the final design inside a laptop frame. It loops without
 * sound, and clicking the screen pauses or plays it. Visitors who ask their
 * device for reduced motion start on the paused first frame.
 */
export default function FinalDesignVideo() {
  const videoRef = useRef(null)
  const [autoPlay] = useState(
    () =>
      AUTOPLAY &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [playing, setPlaying] = useState(false)
  const toggle = () => {
    const video = videoRef.current
    if (video.paused) video.play().catch(() => setPlaying(false))
    else video.pause()
  }
  return (
    <div className="group relative aspect-[1975/1210]">
      <video
        ref={videoRef}
        src="/videos/todoist/final-design.mp4"
        poster="/images/todoist/final-design-poster.png"
        aria-label="Screen recording of the quick start guide, the tutorials window and the mini-player in the redesigned Todoist"
        autoPlay={autoPlay}
        loop
        muted
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute top-[2%] left-[9.1%] h-[88.7%] w-[81.9%] object-cover"
      />
      <img
        src="/images/todoist/laptop-frame.png"
        alt=""
        width={1975}
        height={1210}
        className="pointer-events-none absolute inset-0 size-full"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause video' : 'Play video'}
        className="absolute top-[2%] left-[9.1%] flex h-[88.7%] w-[81.9%] cursor-pointer items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-lilac"
      >
        <span
          aria-hidden="true"
          className={`flex size-14 items-center justify-center rounded-full bg-aubergine/80 transition-opacity ${playing ? 'opacity-0 group-focus-within:opacity-100 group-hover:opacity-100' : ''}`}
        >
          <svg viewBox="0 0 24 24" className="size-6 fill-white">
            <path
              d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4l13 8-13 8z'}
            />
          </svg>
        </span>
      </button>
    </div>
  )
}
