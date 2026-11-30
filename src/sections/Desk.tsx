import { useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Mail, RotateCcw, Satellite } from 'lucide-react'
import { Bubble } from '../components/Bubble'
import { DeskIcon, FileArt, FolderArt, NameTag, StickyNote } from '../components/DeskBits'
import { GelButton } from '../components/GelButton'
import { MiniChart } from '../components/MiniChart'
import { Terminal, type TermLine } from '../components/Terminal'
import { Window } from '../components/Window'
import { contact, person } from '../data/portfolio'
import { deskFields } from '../data/deskFields'

const PROBE: readonly TermLine[] = [
  { kind: 'cmd', text: 'probe r50_ssl4eo_13 --labels 1%' },
  { kind: 'dim', text: '163 labelled patches, 13 bands' },
  { kind: 'hot', text: 'test accuracy 0.940' },
  { kind: 'cmd', text: 'probe r50_imagenet_13 --labels 100%' },
  { kind: 'dim', text: '16,200 labelled patches, 13 bands (imagenet)' },
  { kind: 'hot', text: 'test accuracy 0.940' },
]

type Spot = Pick<CSSProperties, 'left' | 'right' | 'top' | 'bottom'>

type DeskItemProps = {
  id: string
  spot: Spot
  rotate?: number
  delay: number
  z: number
  onRaise: (id: string) => void
  bounds: RefObject<HTMLElement | null>
  className?: string
  children: ReactNode
}

function DeskItem({ id, spot, rotate = 0, delay, z, onRaise, bounds, className = '', children }: DeskItemProps) {
  const reduce = useReducedMotion() ?? false
  const [dragging, setDragging] = useState(false)
  const moved = useRef(false)

  return (
    <motion.div
      className={`desk-item ${className}`}
      style={{ ...spot, zIndex: z, rotate }}
      data-dragging={dragging}
      drag
      dragConstraints={bounds}
      dragElastic={0.06}
      dragMomentum={false}
      whileDrag={{ scale: 1.025 }}
      onPointerDown={() => {
        moved.current = false
        onRaise(id)
      }}
      onDragStart={() => {
        moved.current = true
        setDragging(true)
      }}
      onDragEnd={() => {
        setDragging(false)
        window.setTimeout(() => {
          moved.current = false
        }, 0)
      }}
      onKeyDownCapture={() => {
        moved.current = false
      }}
      onClickCapture={(event) => {
        if (moved.current) {
          moved.current = false
          event.preventDefault()
          event.stopPropagation()
        }
      }}
      initial={reduce ? false : { opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.86, filter: 'blur(6px)', transition: { duration: 0.22 } }}
      transition={{ delay: reduce ? 0 : delay, type: 'spring', stiffness: 240, damping: 24 }}
    >
      {children}
    </motion.div>
  )
}

function SatelliteWindow({ onClose }: { onClose?: () => void }) {
  return (
    <div>
      <Window title="al-jawf_2023.webp" tint="sand" onClose={onClose} className="w-[264px]">
        <div className="relative aspect-[4/3] bg-[#c9a27a]">
          <img
            src="/img/aljawf-desk.webp"
            alt="Sentinel-2 view of centre-pivot fields in Al-Jawf, Saudi Arabia, with detector outlines"
            className="absolute inset-0 h-full w-full"
            draggable={false}
          />
          <svg viewBox="0 0 480 360" className="absolute inset-0 h-full w-full" aria-hidden>
            {deskFields.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="#ffe25a" strokeWidth="2.4" strokeLinejoin="round" />
            ))}
          </svg>
        </div>
      </Window>
      <p className="win-caption">my detector, on real sentinel-2</p>
    </div>
  )
}

function TerminalWindow({ onClose }: { onClose?: () => void }) {
  const [run, setRun] = useState(0)
  return (
    <Window
      title="probe.py — zsh"
      variant="dark"
      onClose={onClose}
      className="w-[336px]"
      tools={
        <button
          type="button"
          className="grid size-5 place-items-center rounded text-[#9a9a9a] hover:text-white"
          aria-label="replay"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => setRun((n) => n + 1)}
        >
          <RotateCcw size={12} strokeWidth={2.4} />
        </button>
      }
    >
      <Terminal key={run} lines={PROBE} active startDelay={run ? 200 : 1300} className="min-h-[178px]" />
    </Window>
  )
}

function ChartWindow({ onClose }: { onClose?: () => void }) {
  return (
    <div>
      <Window title="label_efficiency.svg" tint="ndvi" onClose={onClose} className="w-[272px]">
        <div className="px-2.5 pb-1.5 pt-2.5">
          <MiniChart />
        </div>
      </Window>
      <p className="win-caption">same accuracy, 1% of the labels</p>
    </div>
  )
}

function Intro() {
  return (
    <div className="pointer-events-none relative z-[5] mx-auto flex max-w-[44rem] flex-col items-center px-5 text-center">
      <h1 className="desk-title">{person.name}</h1>
      <p className="desk-tagline mt-5">{person.tagline}</p>
      <div className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-x-5 gap-y-5">
        <div className="flex flex-col items-center gap-2.5">
          <GelButton href="#research" icon={<Satellite size={19} strokeWidth={2.2} aria-hidden />}>
            see my research
          </GelButton>
          <span className="text-[13px] text-ink-3">eurosat · al-jawf · llm agents</span>
        </div>
        <div className="flex flex-col items-center gap-2.5">
          <GelButton href={`mailto:${contact.email}`} tone="white" icon={<Mail size={19} strokeWidth={2.2} aria-hidden />}>
            email me
          </GelButton>
          <span className="text-[13px] text-ink-3">open to research internships</span>
        </div>
      </div>
      <p className="mt-7 text-[13.5px] text-ink-3">{person.school}</p>
    </div>
  )
}

export function Desk() {
  const bounds = useRef<HTMLElement>(null)
  const [order, setOrder] = useState<string[]>([])
  const [closed, setClosed] = useState<string[]>([])
  const raise = (id: string) => setOrder((o) => (o[o.length - 1] === id ? o : [...o.filter((x) => x !== id), id]))
  const z = (id: string) => (order.includes(id) ? 11 + order.indexOf(id) : 10)
  const close = (id: string) => () => setClosed((c) => (c.includes(id) ? c : [...c, id]))
  const open = (id: string) => !closed.includes(id)
  const item = (id: string, delay: number, spot: Spot, rotate?: number) => ({ id, delay, spot, rotate, z: z(id), onRaise: raise, bounds })

  return (
    <section id="top" ref={bounds} className="desk flex flex-col pt-12 lg:justify-center lg:pt-0" aria-label="introduction">
      <div className="hidden lg:block">
        <AnimatePresence>
          {open('sat') ? (
            <DeskItem key="sat" {...item('sat', 0.15, { left: '3.5%', top: '6%' }, -1.5)}>
              <SatelliteWindow onClose={close('sat')} />
            </DeskItem>
          ) : null}
          {open('term') ? (
            <DeskItem key="term" {...item('term', 0.28, { left: '27%', top: '4.5%' })}>
              <TerminalWindow onClose={close('term')} />
            </DeskItem>
          ) : null}
          {open('chart') ? (
            <DeskItem key="chart" {...item('chart', 0.4, { right: '4%', bottom: '7%' }, 1.2)}>
              <ChartWindow onClose={close('chart')} />
            </DeskItem>
          ) : null}
        </AnimatePresence>

        <DeskItem {...item('note', 0.5, { left: '61%', top: '8%' }, 2.5)} className="hidden lg:block">
          <StickyNote>
            todo: fine-tune end to end.
            <br />
            linear probes only so far.
            <br />
            <span className="mt-2 block text-right">— k</span>
          </StickyNote>
        </DeskItem>

        <DeskItem {...item('tag', 0.58, { right: '4.5%', top: '8%' }, 6)}>
          <NameTag name="kasim" />
        </DeskItem>

        <DeskItem {...item('ask', 0.66, { left: '4.5%', top: '51%' })} className="hidden xl:block">
          <div className="flex w-[15rem] flex-col gap-2.5">
            <Bubble size="sm" className="self-end">ndvi of farm 001 on 15 may?</Bubble>
            <Bubble size="sm" side="recv">0.411, from the 17 may scene. numbers checked against tool output.</Bubble>
          </div>
        </DeskItem>

        <DeskItem {...item('eurosat', 0.72, { left: '2.5%', bottom: '6%' })}>
          <DeskIcon art={<FolderArt />} label="eurosat/" href="#research" />
        </DeskItem>
        <DeskItem {...item('reef', 0.76, { left: '11%', bottom: '3.5%' })} className="hidden lg:block">
          <DeskIcon art={<FolderArt hue="green" />} label="reef-fish/" href="#lab" />
        </DeskItem>
        <DeskItem {...item('med', 0.8, { right: '25%', bottom: '5%' })} className="hidden lg:block">
          <DeskIcon art={<FolderArt hue="coral" />} label="medmnist/" href="#lab" />
        </DeskItem>
        <DeskItem {...item('pt', 0.84, { left: '25%', bottom: '6.5%' })}>
          <DeskIcon art={<FileArt badge=".pt" />} label="r50_ssl4eo.pt" />
        </DeskItem>

        <DeskItem {...item('k1', 0.9, { left: '23%', top: '30%' })} className="hidden lg:block">
          <span className="kaomoji" aria-hidden>(•‿•)</span>
        </DeskItem>
        <DeskItem {...item('k2', 0.94, { right: '17%', top: '34%' })} className="hidden xl:block">
          <span className="kaomoji" aria-hidden>ʕ•ᴥ•ʔ</span>
        </DeskItem>
        <DeskItem {...item('k3', 0.98, { left: '48%', bottom: '13%' })} className="hidden lg:block">
          <span className="kaomoji" aria-hidden>( ˘▽˘)っ</span>
        </DeskItem>

        <div className="desk-hint pointer-events-none absolute right-[4.5%] top-[25%] hidden w-44 text-right lg:block" aria-hidden>
          psst, everything on this desk can be dragged
        </div>

        {closed.length ? (
          <button
            type="button"
            className="gel gel-white gel-sm reopen"
            onClick={() => setClosed([])}
          >
            <RotateCcw size={13} strokeWidth={2.4} aria-hidden />
            reopen {closed.length} {closed.length === 1 ? 'window' : 'windows'}
          </button>
        ) : null}
      </div>

      <Intro />

      <div className="mt-10 lg:hidden">
        <div className="desk-strip">
          <SatelliteWindow />
          <div className="pt-1">
            <TerminalWindow />
          </div>
          <ChartWindow />
        </div>
      </div>
    </section>
  )
}
