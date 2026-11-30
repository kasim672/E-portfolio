import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Notebook } from 'lucide-react'
import { Window } from '../components/Window'
import { about } from '../data/portfolio'

const N = 12
const ease = (t: number) => (1 - Math.exp(-4 * t)) / (1 - Math.exp(-4))

/** Patch positions in % of the stage: a falling loss curve and a rising accuracy curve. */
const loss = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1)
  return { x: 1 + 19 * t, y: 4 + 72 * ease(t), sprite: i }
})
const accuracy = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1)
  return { x: 75 + 17 * t, y: 76 - 72 * ease(t), sprite: N - 1 - i }
})

function Curve({ points, show, label, labelPos }: {
  points: typeof loss
  show: boolean
  label: string
  labelPos: { left?: string; right?: string; top: string }
}) {
  const reduce = useReducedMotion() ?? false
  return (
    <>
      {points.map((p, i) => (
        <motion.span
          key={i}
          className="patch"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            zIndex: N - i,
            backgroundPosition: `${(p.sprite / (N - 1)) * 100}% 0`,
          }}
          initial={reduce ? false : { opacity: 0, scale: 0.6, y: 18 }}
          animate={show ? { opacity: 1, scale: 1, y: 0 } : undefined}
          transition={{ delay: i * 0.06, type: 'spring', stiffness: 300, damping: 22 }}
        />
      ))}
      <span className="curve-label" style={labelPos}>
        {label}
      </span>
    </>
  )
}

export function About() {
  const stage = useRef<HTMLDivElement>(null)
  const show = useInView(stage, { once: true, amount: 0.3 })

  return (
    <section id="about" className="mx-auto max-w-[1280px] overflow-x-clip px-5 pt-28">
      <h2 className="sr-only">about me</h2>
      <div ref={stage} className="relative lg:min-h-[640px] lg:py-10">
        <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
          <Curve points={loss} show={show} label="training loss" labelPos={{ left: '7%', top: '0%' }} />
          <Curve points={accuracy} show={show} label="accuracy" labelPos={{ right: '7%', top: '-1%' }} />
        </div>

        <Window
          title="about.txt"
          variant="notes"
          titleIcon={<Notebook size={13} strokeWidth={2.2} aria-hidden className="text-[#8a7a3c]" />}
          className="relative z-20 mx-auto max-w-[580px]"
        >
          <div className="notes-body">
            {about.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              {about.craft.lead}
              <span className="hl">{about.craft.highlight}</span>
            </p>
            <p>{about.closing}</p>

            <div className="mt-8 flex items-end justify-between gap-6">
              <div>
                <div className="text-[15px] font-[600] text-ink">kasim,</div>
                <div className="text-[14px] text-ink-3">third-year, b.tech computer engineering</div>
              </div>
              <div className="font-hand text-[34px] leading-none text-ink" aria-hidden>
                kasim
              </div>
            </div>
          </div>
        </Window>
        <p className="win-caption relative z-20">
          the patches are real sentinel-2 views: al-jawf, mumbai, the ghats, the red sea and more
        </p>
      </div>
    </section>
  )
}
