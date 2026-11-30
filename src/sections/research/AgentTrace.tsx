import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { RotateCcw, ShieldCheck } from 'lucide-react'
import { Bubble, TypedBubble } from '../../components/Bubble'
import { Window } from '../../components/Window'

const QUESTION = 'what was the mean ndvi of farm aljawf_cand_001 on 15 may 2023?'
const STEP_AT = [0, 3600, 5200, 6600, 7600]

function ToolCall({ children, result }: { children: ReactNode; result: ReactNode }) {
  return (
    <div className="tool-call">
      {children}
      <div className="mt-1.5 text-ink-3">{result}</div>
    </div>
  )
}

function Reveal({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {show ? (
        <motion.div
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function Trace({ active }: { active: boolean }) {
  const reduce = useReducedMotion() ?? false
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!active || reduce) return
    const timers = STEP_AT.slice(1).map((at, k) => window.setTimeout(() => setStep(k + 1), at))
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [active, reduce])

  const shown = reduce ? STEP_AT.length - 1 : step
  return (
    <div className="trace">
      <TypedBubble text={QUESTION} active={active} size="sm" className="self-end" startDelay={500} speed={28} />
      <Reveal show={shown >= 1}>
        <ToolCall result={<>→ Farm {'{'} lon: <span className="num">38.27472</span>, lat: <span className="num">30.043299</span> {'}'}</>}>
          <span className="fn">identify_farm</span>(farm_id=<span className="str">"aljawf_cand_001"</span>)
        </ToolCall>
      </Reveal>
      <Reveal show={shown >= 2}>
        <ToolCall
          result={
            <>
              → NDVIStats {'{'} mean: <span className="num">0.411</span>, actual_date: <span className="str">"2023-05-17"</span>,
              date_offset_days: <span className="num">2</span>, valid_pixels: <span className="num">2393</span> {'}'}
            </>
          }
        >
          <span className="fn">calculate_ndvi_statistics</span>(lon=<span className="num">38.27472</span>, lat=
          <span className="num">30.043299</span>, date=<span className="str">"2023-05-15"</span>, scope=
          <span className="str">"farm"</span>)
        </ToolCall>
      </Reveal>
      <Reveal show={shown >= 3}>
        <Bubble side="recv" size="sm">
          The mean NDVI was 0.411, from the 17 May 2023 scene, 2 days after the date you asked for.
        </Bubble>
      </Reveal>
      <Reveal show={shown >= 4}>
        <p className="flex items-center gap-2 text-[13px] font-[600] text-ssl">
          <ShieldCheck size={16} strokeWidth={2.2} aria-hidden />
          grounding verifier: 0.411 and 2 both appear in tool output
        </p>
      </Reveal>
    </div>
  )
}

export function AgentTrace({ active }: { active: boolean }) {
  const [run, setRun] = useState(0)
  return (
    <Window
      title="farm-qa — what the tools return"
      tint="sky"
      tools={
        <button
          type="button"
          className="grid size-6 place-items-center rounded-md text-ink-2 hover:bg-black/5"
          aria-label="replay the trace"
          onClick={() => setRun((n) => n + 1)}
        >
          <RotateCcw size={13} strokeWidth={2.4} />
        </button>
      }
    >
      <Trace key={run} active={active} />
      <p className="border-t border-line px-5 py-3 text-[12px] text-ink-3">
        Not a recorded model run. Tool values come from docs/ndvi_verified.json; the call sequence and the reply are
        illustrative.
      </p>
    </Window>
  )
}
