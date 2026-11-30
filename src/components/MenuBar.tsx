import { useEffect, useRef, useState } from 'react'
import { BatteryMedium, ChevronDown, Search, Wifi } from 'lucide-react'
import { contact, nav, person } from '../data/portfolio'
import { useClock } from '../lib/useClock'

function AppMenu() {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        className="flex items-center gap-1 font-bold text-ink"
        aria-expanded={open}
        aria-controls="app-menu"
        onClick={() => setOpen((value) => !value)}
      >
        kasim
        <ChevronDown size={14} strokeWidth={2.4} aria-hidden className="md:hidden" />
      </button>
      {open ? (
        <nav id="app-menu" className="app-menu" aria-label="sections">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href={contact.github} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            github
          </a>
        </nav>
      ) : null}
    </div>
  )
}

export function MenuBar() {
  const time = useClock(person.timeZone)

  return (
    <header className="menubar">
      <div className="flex items-center gap-5">
        <AppMenu />
        <nav aria-label="primary" className="hidden items-center gap-5 md:flex">
          {nav.map((item) => (
            <a key={item.id} className="menubar-link" href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <a href="#top" className="menubar-mark" aria-label="back to top">
        <img src="/favicon.svg?v=2" width={26} height={26} alt="" className="block" draggable={false} />
      </a>

      <div className="ml-auto flex items-center gap-4 text-[#565656]">
        <button
          type="button"
          className="grid size-8 place-items-center rounded-md hover:bg-black/5"
          aria-label="search (ctrl or cmd + k)"
          onClick={() => window.dispatchEvent(new Event('spotlight:open'))}
        >
          <Search size={16} strokeWidth={2.3} aria-hidden />
        </button>
        <Wifi size={15} strokeWidth={2.2} aria-hidden className="hidden sm:block" />
        <BatteryMedium size={19} strokeWidth={1.8} aria-hidden className="hidden sm:block" />
        <span className="tabular hidden sm:inline" aria-label={`time in ${person.city}`}>
          {person.city} {time}
        </span>
        <a className="font-semibold text-aqua no-underline hover:underline" href={`mailto:${contact.email}`}>
          email me
        </a>
      </div>
    </header>
  )
}
