import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const KONAMI = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a',
]
const WORD = ['k', 'a', 's', 'i', 'm']
const COUNT = 40
const RAIN_MS = 4000
const TOAST_MS = 3000

interface Piece {
  id: number
  x: number
  rotate: number
  duration: number
  delay: number
}

function makePieces(): Piece[] {
  return Array.from({ length: COUNT }, (_, id) => ({
    id,
    x: Math.random() * 100,
    rotate: (Math.random() - 0.5) * 720,
    duration: 2.2 + Math.random() * 1.4,
    delay: Math.random() * 0.4,
  }))
}

function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.tagName === 'SELECT' ||
    target.isContentEditable
  )
}

function matches(buffer: string[], seq: string[]): boolean {
  return seq.length <= buffer.length && seq.every((k, i) => buffer[buffer.length - seq.length + i] === k)
}

export function EasterEggs() {
  const [pieces, setPieces] = useState<Piece[]>([])
  const [toast, setToast] = useState(false)
  const active = useRef(false)
  const timers = useRef<number[]>([])

  const trigger = useCallback(() => {
    if (active.current) return
    active.current = true
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) setPieces(makePieces())
    setToast(true)
    timers.current.push(
      window.setTimeout(() => setToast(false), TOAST_MS),
      window.setTimeout(() => {
        setPieces([])
        active.current = false
      }, RAIN_MS),
    )
  }, [])

  useEffect(() => {
    let buffer: string[] = []
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      buffer = [...buffer, key].slice(-KONAMI.length)
      if (matches(buffer, KONAMI) || matches(buffer, WORD)) {
        buffer = []
        trigger()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      timers.current.forEach((t) => window.clearTimeout(t))
      timers.current = []
      active.current = false
    }
  }, [trigger])

  if (pieces.length === 0 && !toast) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[120] overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-0 size-[52px] rounded-[10px] border-[3px] border-white shadow-[0_6px_16px_rgba(0,0,0,0.18)]"
          style={{
            left: `${p.x}%`,
            backgroundImage: 'url(/img/patches.webp)',
            backgroundSize: '1200% 100%',
            backgroundPosition: `${((p.id % 12) / 11) * 100}% 0`,
          }}
          initial={{ y: -80, rotate: 0 }}
          animate={{ y: window.innerHeight + 80, rotate: p.rotate }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
        />
      ))}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            className="font-hand text-ink absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full bg-white px-5 py-2 text-sm shadow-[0_6px_20px_rgba(0,0,0,0.15)]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            you found the satellite rain (•‿•)
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
