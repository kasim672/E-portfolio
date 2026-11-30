type LossMarkProps = {
  size?: number
  className?: string
  strokeWidth?: number
}

/** A training-loss curve: steep drop, then flat. The site's mark. */
export function LossMark({ size = 34, className = '', strokeWidth = 2.6 }: LossMarkProps) {
  return (
    <svg
      width={size}
      height={size * 0.56}
      viewBox="0 0 36 20"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M2.5 2.5c1.6 7.4 3.6 11.3 7 13.1 4.2 2.2 10.2 1.5 16.2 1.6 2.9 0 5.3.1 7.8.2"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="33.5" cy="17.4" r="2" fill="currentColor" />
    </svg>
  )
}
