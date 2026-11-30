import { useEffect, useRef, useState, type ComponentType, type SVGProps } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { FlaskConical, Mail, Notebook, Package, Satellite } from 'lucide-react'
import { contact } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './icons/SocialIcons'

type IconType = ComponentType<SVGProps<SVGSVGElement>>

interface Item {
  label: string
  href: string
  icon: IconType
  a: string
  b: string
  section?: string
  external?: boolean
  /** Real image instead of a glyph: a CSS background (sprite tile or picture). */
  art?: string
}

const BASE = 48
const PEAK = 74
const RANGE = 120

const SECTION_ITEMS: Item[] = [
  { label: 'research', href: '#research', section: 'research', icon: FlaskConical, a: '#7fb8ff', b: '#1f6fe0', art: "url('/img/patches.webp') 45.45% 0 / 1200% 100%" },
  { label: 'al-jawf map', href: '#map', section: 'map', icon: Satellite, a: '#6fe0c4', b: '#12957c', art: "url('/img/patches.webp') 0% 0 / 1200% 100%" },
  { label: 'shipped', href: '#shipped', section: 'shipped', icon: Package, a: '#ffc878', b: '#e07b12', art: "url('/img/patches.webp') 9.09% 0 / 1200% 100%" },
  { label: 'about', href: '#about', section: 'about', icon: Notebook, a: '#c9a2ff', b: '#7a45d6', art: "url('/favicon.svg?v=2') center / cover" },
  { label: 'contact', href: '#contact', section: 'contact', icon: Mail, a: '#ff9aa8', b: '#d82f4a' },
]

const LINK_ITEMS: Item[] = [
  { label: 'github', href: contact.github, icon: GitHubIcon, a: '#6b6f78', b: '#24262b', external: true },
  { label: 'linkedin', href: contact.linkedin, icon: LinkedInIcon, a: '#6cb4f5', b: '#0a66c2', external: true },
  { label: 'email', href: `mailto:${contact.email}`, icon: Mail, a: '#9aa4b2', b: '#566070' },
]

function DockItem({
  item,
  mouseX,
  magnify,
  active,
  onNavigate,
}: {
  item: Item
  mouseX: MotionValue<number>
  magnify: boolean
  active: boolean
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, item: Item) => void
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [tip, setTip] = useState(false)
  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect()
    return r ? x - (r.left + r.width / 2) : Infinity
  })
  const target = useTransform(distance, [-RANGE, 0, RANGE], [BASE, PEAK, BASE])
  const size = useSpring(target, { stiffness: 380, damping: 26, mass: 0.6 })
  // The tile grows upward past the 48px item, so the label follows its top edge.
  const tipBottom = useTransform(size, (s) => s + 10)
  const Icon = item.icon

  return (
    <a
      ref={ref}
      className="dock-item"
      href={item.href}
      aria-label={item.label}
      aria-current={active ? 'location' : undefined}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noreferrer noopener' : undefined}
      onClick={(e) => onNavigate(e, item)}
      onMouseEnter={() => setTip(true)}
      onMouseLeave={() => setTip(false)}
      onFocus={() => setTip(true)}
      onBlur={() => setTip(false)}
    >
      <AnimatePresence>
        {tip && (
          <motion.span
            className="dock-tip font-sans"
            style={{ bottom: magnify ? tipBottom : BASE + 10 }}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            aria-hidden="true"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
      <motion.span
        className="dock-tile"
        style={
          {
            '--dock-a': item.a,
            '--dock-b': item.b,
            width: magnify ? size : BASE,
            height: magnify ? size : BASE,
          } as React.CSSProperties
        }
      >
        {item.art ? <span className="absolute inset-0" style={{ background: item.art }} aria-hidden="true" /> : <Icon aria-hidden="true" />}
      </motion.span>
      {active && <span className="dock-dot" aria-hidden="true" />}
    </a>
  )
}

export function Dock() {
  const reduced = useReducedMotion()
  const [fine, setFine] = useState(false)
  const [visible, setVisible] = useState(false)
  const [inView, setInView] = useState<ReadonlySet<string>>(new Set())
  const mouseX = useMotionValue(Infinity)
  const magnify = fine && !reduced

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const form = document.querySelector('#contact form')
      const formRect = form?.getBoundingClientRect()
      const overForm = !!formRect && formRect.top < window.innerHeight && formRect.bottom > 0
      setVisible(window.scrollY > window.innerHeight * 0.7 && !overForm)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        setInView((prev) => {
          const next = new Set(prev)
          for (const e of entries) {
            if (e.isIntersecting) next.add(e.target.id)
            else next.delete(e.target.id)
          }
          return next
        })
      },
      { rootMargin: '-40% 0px -40% 0px' },
    )
    for (const it of SECTION_ITEMS) {
      const el = it.section ? document.getElementById(it.section) : null
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  const onNavigate = (e: React.MouseEvent<HTMLAnchorElement>, item: Item) => {
    if (!item.section) return
    const el = document.getElementById(item.section)
    if (!el) return
    e.preventDefault()
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(null, '', item.href)
  }

  const renderItem = (item: Item) => (
    <DockItem
      key={item.label}
      item={item}
      mouseX={mouseX}
      magnify={magnify}
      active={!!item.section && inView.has(item.section)}
      onNavigate={onNavigate}
    />
  )

  return (
    <nav className="dock-nav" aria-label="dock" data-visible={visible}>
      <div
        className="dock-surface"
        onMouseMove={(e) => magnify && mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
      >
        {SECTION_ITEMS.map(renderItem)}
        <span className="dock-sep" role="separator" aria-orientation="vertical" />
        {LINK_ITEMS.map(renderItem)}
      </div>
    </nav>
  )
}
