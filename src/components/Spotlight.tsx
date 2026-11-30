import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import type { ComponentType, KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  CornerDownLeft,
  Copy,
  FlaskConical,
  Mail,
  Notebook,
  Package,
  Satellite,
  Search,
  User,
} from 'lucide-react'
import { contact, shipped } from '../data/portfolio'
import '../styles/spotlight.css'

type Group = 'sections' | 'research' | 'projects' | 'links'
type IconType = ComponentType<{ size?: number; 'aria-hidden'?: boolean }>

interface Item {
  id: string
  group: Group
  title: string
  hint?: string
  keywords: string
  icon: IconType
  run: () => void
  keepOpen?: boolean
}

const GROUP_LABEL: Record<Group, string> = {
  sections: 'sections',
  research: 'research',
  projects: 'projects',
  links: 'links',
}
const GROUP_ORDER: readonly Group[] = ['sections', 'research', 'projects', 'links']

function isSubsequence(query: string, text: string): boolean {
  let i = 0
  for (let j = 0; j < text.length && i < query.length; j++) {
    if (text[j] === query[i]) i++
  }
  return i === query.length
}

function matches(query: string, item: Item): boolean {
  const q = query.toLowerCase().replace(/\s+/g, '')
  if (!q) return true
  const hay = `${item.title} ${item.keywords}`.toLowerCase().replace(/\s+/g, '')
  return isSubsequence(q, hay)
}

function truncate(text: string, max = 70): string {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text
}

function isTypingTarget(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false
  return el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable
}

export function Spotlight() {
  const reduced = useReducedMotion() ?? false
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const uid = useId()
  const listId = `${uid}-list`

  const openPalette = useCallback(() => {
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setQuery('')
    setActive(0)
    setOpen(true)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        openPalette()
      } else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !isTypingTarget(e.target)) {
        e.preventDefault()
        openPalette()
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('spotlight:open', openPalette)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('spotlight:open', openPalette)
    }
  }, [openPalette])

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(t)
  }, [copied])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()
    const target = returnFocus.current
    return () => {
      document.body.style.overflow = prev
      target?.focus?.()
    }
  }, [open])

  const items = useMemo<Item[]>(() => {
    const goto = (hash: string) => () => {
      const el = document.getElementById(hash)
      if (!el) return
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      history.replaceState(null, '', `#${hash}`)
    }
    const section = (hash: string, title: string, group: Group, keywords: string, icon: IconType): Item => ({
      id: `sec-${hash}`, group, title, keywords, icon, run: goto(hash),
    })
    const openUrl = (url: string) => () => {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
    const projects: Item[] = shipped.flatMap((p, i) => {
      const url = p.live ?? p.repo
      if (!url) return []
      return [{
        id: `proj-${i}`,
        group: 'projects' as const,
        title: p.name,
        hint: truncate(p.blurb),
        keywords: `${p.stack.join(' ')} ${p.file}`,
        icon: Package,
        run: openUrl(url),
      }]
    })
    return [
      section('research', 'research', 'sections', 'papers study', FlaskConical),
      section('map', 'al-jawf map', 'research', 'satellite eurosat land cover', Satellite),
      section('lab', 'the lab', 'research', 'experiments studies', FlaskConical),
      section('about', 'about', 'sections', 'kasim bio', User),
      section('shipped', 'shipped projects', 'sections', 'work', Package),
      section('system', 'about this kasim', 'sections', 'system specs', Notebook),
      section('contact', 'contact', 'sections', 'reach hello', Mail),
      ...projects,
      { id: 'act-email', group: 'links', title: 'email kasim', hint: contact.email, keywords: 'mail send', icon: Mail,
        run: () => { window.location.href = `mailto:${contact.email}` } },
      { id: 'act-copy', group: 'links', title: 'copy email address', keywords: 'clipboard', icon: Copy, keepOpen: true,
        run: () => {
          void navigator.clipboard.writeText(contact.email).then(() => {
            setCopied(true)
          }).catch(() => { /* clipboard unavailable; nothing to confirm */ })
        } },
      { id: 'act-github', group: 'links', title: 'github', hint: 'kasim672', keywords: 'code repos', icon: ArrowUpRight, run: openUrl(contact.github) },
      { id: 'act-linkedin', group: 'links', title: 'linkedin', hint: 'kasimghanchi', keywords: 'profile', icon: ArrowUpRight, run: openUrl(contact.linkedin) },
    ]
  }, [reduced])

  const results = useMemo(() => {
    const filtered = items.filter((it) => matches(query, it))
    return GROUP_ORDER.flatMap((g) => filtered.filter((it) => it.group === g))
  }, [items, query])

  const activeIndex = Math.min(active, Math.max(results.length - 1, 0))
  const activeId = results[activeIndex] ? `${uid}-opt-${results[activeIndex].id}` : undefined

  useEffect(() => {
    if (!open || !activeId) return
    document.getElementById(activeId)?.scrollIntoView({ block: 'nearest' })
  }, [open, activeId])

  const choose = (item: Item | undefined) => {
    if (!item) return
    item.run()
    if (!item.keepOpen) close()
  }

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (results.length) setActive((activeIndex + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (results.length) setActive((activeIndex - 1 + results.length) % results.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      choose(results[activeIndex])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      close()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="spotlight-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.14 }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}
        >
          <motion.div
            className="spotlight-panel"
            role="dialog"
            aria-modal="true"
            aria-label="spotlight search"
            initial={{ opacity: 0, scale: reduced ? 1 : 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reduced ? 1 : 0.98 }}
            transition={{ duration: reduced ? 0 : 0.14, ease: 'easeOut' }}
            onKeyDown={(e) => { if (e.key === 'Escape') close() }}
          >
            <div className="spotlight-field">
              <Search size={20} aria-hidden />
              <input
                ref={inputRef}
                className="spotlight-input"
                type="text"
                role="combobox"
                aria-expanded={results.length > 0}
                aria-controls={listId}
                aria-activedescendant={activeId}
                aria-autocomplete="list"
                aria-label="search"
                placeholder="search sections, projects, links"
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActive(0) }}
                onKeyDown={onInputKey}
              />
            </div>
            <ul ref={listRef} id={listId} role="listbox" aria-label="results" className="spotlight-list">
              {results.length === 0 && <li className="spotlight-empty" role="presentation">nothing matches that</li>}
              {results.map((item, i) => {
                const Icon = item.icon
                const showHeader = i === 0 || results[i - 1].group !== item.group
                const isCopy = item.id === 'act-copy'
                return (
                  <li key={item.id} role="presentation">
                    {showHeader && <div className="spotlight-group" role="presentation">{GROUP_LABEL[item.group]}</div>}
                    <div
                      id={`${uid}-opt-${item.id}`}
                      role="option"
                      aria-selected={i === activeIndex}
                      className="spotlight-row"
                      data-active={i === activeIndex}
                      onMouseMove={() => { if (i !== activeIndex) setActive(i) }}
                      onClick={() => choose(item)}
                    >
                      {isCopy && copied ? <Check size={18} aria-hidden /> : <Icon size={18} aria-hidden />}
                      <span className="spotlight-title">{isCopy && copied ? 'copied' : item.title}</span>
                      {item.hint && <span className="spotlight-hint">{item.hint}</span>}
                      {i === activeIndex && <CornerDownLeft size={14} aria-hidden />}
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="spotlight-footer">up/down to move · enter to open · esc to close</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
