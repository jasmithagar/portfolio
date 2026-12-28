import { useRef, useState } from 'react'

// Set to false to show the poster with a play button instead.
const AUTOPLAY = true

/**
 * Screen recording inside a laptop frame. It loops without sound, and clicking
 * the screen pauses or plays it. Visitors who ask their device for reduced
 * motion start on the paused poster.
 *
 * `frame` is a laptop image with a see-through screen, and `screenClass`
 * positions the recording behind that screen.
 */
export default function LaptopVideo({
  src,
  poster,
  label,
  frame,
  screenClass,
  className = '',
}) {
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
    <div
      style={{ aspectRatio: `${frame.width}/${frame.height}` }}
      className={`group relative ${className}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={label}
        autoPlay={autoPlay}
        loop
        muted
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`absolute ${screenClass}`}
      />
      <img
        src={frame.src}
        alt=""
        width={frame.width}
        height={frame.height}
        className="pointer-events-none absolute inset-0 size-full"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause video' : 'Play video'}
        className={`absolute flex cursor-pointer items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-sky ${screenClass}`}
      >
        <span
          aria-hidden="true"
          className={`flex size-14 items-center justify-center rounded-full bg-cocoa/80 transition-opacity ${playing ? 'opacity-0 group-focus-within:opacity-100 group-hover:opacity-100' : ''}`}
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
