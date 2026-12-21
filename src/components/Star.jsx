/** The soft blue star sticker used on the home hero and Costco page. */
export default function Star({ className, rotate = 0 }) {
  return (
    <svg
      viewBox="0 0 56 54"
      aria-hidden="true"
      className={className}
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      <path
        d="M28 2.5l7.6 15.6 17.1 2.4-12.4 12.1 2.9 17.1L28 41.6l-15.2 8.1 2.9-17.1L3.3 20.5l17.1-2.4z"
        fill="#c4ecff"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity="0.9"
      />
    </svg>
  )
}
