/** A phone screenshot inside the thick black rounded frame used across case studies. */
export default function PhoneScreen({
  src,
  video,
  alt,
  className = 'w-[170px] rounded-[20px]',
}) {
  return (
    <div
      className={`relative aspect-[170/369] shrink-0 overflow-hidden border-8 border-black bg-white ${className}`}
    >
      {video ? (
        <video
          src={video}
          poster={src}
          aria-label={alt}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 size-full object-cover"
        />
      ) : src ? (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 size-full object-cover"
        />
      ) : null}
    </div>
  )
}
