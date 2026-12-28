/** A phone screenshot or recording with rounded corners. */
export default function PhoneScreen({
  src,
  video,
  alt,
  aspect = '170/369',
  className = 'h-[369px] rounded-[20px]',
}) {
  return (
    <div
      style={{ aspectRatio: aspect }}
      className={`relative shrink-0 overflow-hidden bg-white ${className}`}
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
      ) : (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 size-full object-cover"
        />
      )}
    </div>
  )
}
