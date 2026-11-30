import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

type Options = {
  /** Start typing once this is true. */
  active: boolean
  /** Average milliseconds per character. */
  speed?: number
  startDelay?: number
}

/**
 * Reveals `text` one character at a time once `active` turns true.
 * Remount the caller (change its `key`) to replay. With reduced motion the
 * full text shows immediately.
 */
export function useTypewriter(text: string, { active, speed = 34, startDelay = 0 }: Options) {
  const reduce = useReducedMotion() ?? false
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active || reduce) return
    let typed = 0
    let timer = 0
    const step = () => {
      typed += 1
      setCount(typed)
      if (typed < text.length) {
        const pause = /[,.?:]/.test(text[typed - 1] ?? '') ? 4 : 1
        timer = window.setTimeout(step, speed * pause * (0.6 + Math.random() * 0.8))
      }
    }
    timer = window.setTimeout(step, startDelay)
    return () => window.clearTimeout(timer)
  }, [active, reduce, speed, startDelay, text])

  const shown = reduce ? text : text.slice(0, count)
  return { shown, done: shown.length === text.length }
}
