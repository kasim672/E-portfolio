import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'

const STORAGE_KEY = 'kasim-notified'
const SHOW_DELAY_MS = 7000
const AUTO_DISMISS_MS = 12000
const MIN_WIDTH_PX = 640

function readFlag(): boolean {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) !== null
  } catch {
    return false
  }
}

function writeFlag(): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    // storage unavailable; banner may reappear next load
  }
}

export function Notification() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const remaining = useRef(AUTO_DISMISS_MS)

  const dismiss = useCallback(() => setVisible(false), [])

  // show after delay
  useEffect(() => {
    const id = window.setTimeout(() => {
      if (readFlag() || window.innerWidth < MIN_WIDTH_PX) return
      remaining.current = AUTO_DISMISS_MS
      setVisible(true)
      writeFlag()
    }, SHOW_DELAY_MS)
    return () => window.clearTimeout(id)
  }, [])

  // auto-dismiss, paused while hovered or focused
  useEffect(() => {
    if (!visible || paused) return
    const startedAt = Date.now()
    const id = window.setTimeout(dismiss, remaining.current)
    return () => {
      window.clearTimeout(id)
      remaining.current = Math.max(0, remaining.current - (Date.now() - startedAt))
    }
  }, [visible, paused, dismiss])

  const showMe = () => {
    document
      .getElementById('research')
      ?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    dismiss()
  }

  const hold = () => setPaused(true)
  const release = () => setPaused(false)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="notif"
          role="status"
          aria-live="polite"
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
          transition={
            reduce
              ? { duration: 0.15 }
              : { type: 'spring', stiffness: 380, damping: 32 }
          }
          onMouseEnter={hold}
          onMouseLeave={release}
          onFocus={hold}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) release()
          }}
        >
          <img
            className="notif-icon"
            src="/favicon.svg?v=2"
            width={38}
            height={38}
            alt=""
          />
          <div className="notif-main">
            <div className="notif-head">
              <span>kasim</span>
              <span>now</span>
            </div>
            <div className="notif-title">this page has live data</div>
            <div className="notif-body">
              drag the label slider in research, or switch years on the al-jawf map.
            </div>
            <div className="notif-actions">
              <button type="button" className="gel gel-blue gel-sm" onClick={showMe}>
                show me
              </button>
            </div>
          </div>
          <button
            type="button"
            className="notif-close"
            aria-label="dismiss"
            onClick={dismiss}
          >
            <X size={14} aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
