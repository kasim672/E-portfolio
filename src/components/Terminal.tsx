import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export type TermLine = { kind: 'cmd' | 'out' | 'dim' | 'hot'; text: string }

type TerminalProps = {
  lines: readonly TermLine[]
  active: boolean
  startDelay?: number
  className?: string
}

/** Types each command, then prints its output after a short pause. Remount to replay. */
export function Terminal({ lines, active, startDelay = 400, className = '' }: TerminalProps) {
  const reduce = useReducedMotion() ?? false
  const [line, setLine] = useState(0)
  const [chars, setChars] = useState(0)

  useEffect(() => {
    if (!active || reduce) return
    let timer = 0
    let l = 0
    let c = 0
    const step = () => {
      const current = lines[l]
      if (!current) return
      if (current.kind === 'cmd' && c < current.text.length) {
        c += 1
        setChars(c)
        timer = window.setTimeout(step, 26 + Math.random() * 40)
        return
      }
      l += 1
      c = 0
      setLine(l)
      setChars(0)
      const next = lines[l]
      if (next) timer = window.setTimeout(step, next.kind === 'cmd' ? 650 : 260)
    }
    timer = window.setTimeout(step, startDelay)
    return () => window.clearTimeout(timer)
  }, [active, reduce, lines, startDelay])

  const done = reduce || line >= lines.length

  return (
    <div className={`term ${className}`}>
      <span className="sr-only">{lines.map((l) => (l.kind === 'cmd' ? `$ ${l.text}` : l.text)).join('\n')}</span>
      <span aria-hidden>
        {lines.map((l, i) => {
          if (!done && i > line) return null
          const text = !done && i === line ? l.text.slice(0, chars) : l.text
          if (!done && i === line && l.kind !== 'cmd') return null
          return (
            <div key={i} className={l.kind === 'cmd' ? '' : l.kind}>
              {l.kind === 'cmd' ? <span className="prompt">$ </span> : null}
              {text}
              {!done && i === line ? <span className="caret" /> : null}
            </div>
          )
        })}
        {done ? (
          <div>
            <span className="prompt">$ </span>
            <span className="caret" />
          </div>
        ) : null}
      </span>
    </div>
  )
}
