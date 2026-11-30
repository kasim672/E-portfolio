import type { ReactNode } from 'react'
import { useTypewriter } from '../lib/useTypewriter'

type Side = 'sent' | 'recv'

function Tail({ side }: { side: Side }) {
  const sent = side === 'sent'
  return (
    <svg
      className="bubble-tail"
      viewBox="0 0 18 16"
      aria-hidden
      style={sent ? { right: -7 } : { left: -7, transform: 'scaleX(-1)' }}
    >
      <path
        d="M0 0c1.5 6.5 6 12 17 15.2C11.5 16.4 4.6 14.8 0 11Z"
        fill={sent ? '#a1cbff' : '#e7e7ea'}
        stroke={sent ? '#6ea5ec' : '#d6d6da'}
        strokeWidth="1"
      />
    </svg>
  )
}

type BubbleProps = {
  side?: Side
  size?: 'lg' | 'sm'
  children: ReactNode
  className?: string
}

export function Bubble({ side = 'sent', size = 'lg', children, className = '' }: BubbleProps) {
  return (
    <div className={`bubble bubble-${side} ${size === 'sm' ? 'bubble-sm' : ''} ${className}`}>
      {children}
      <Tail side={side} />
    </div>
  )
}

type TypedBubbleProps = Omit<BubbleProps, 'children'> & {
  text: string
  active: boolean
  speed?: number
  startDelay?: number
}

/** A bubble that shows the typing indicator, then types `text` in. */
export function TypedBubble({ text, active, speed, startDelay = 700, ...bubble }: TypedBubbleProps) {
  const { shown, done } = useTypewriter(text, { active, speed, startDelay })
  const waiting = shown.length === 0

  return (
    <Bubble {...bubble}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {waiting ? (
          <span className="typing">
            <span />
            <span />
            <span />
          </span>
        ) : (
          <>
            {shown || '\u00a0'}
            {!done ? <span className="caret" /> : null}
          </>
        )}
      </span>
    </Bubble>
  )
}
