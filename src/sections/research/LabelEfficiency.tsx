import { useState } from 'react'
import { motion } from 'framer-motion'
import { Window } from '../../components/Window'
import { AXIS_MIN, backbones, fractions, labelCounts, type Split } from '../../data/eurosat'

const pct = (v: number) => `${(((v - AXIS_MIN) / (1 - AXIS_MIN)) * 100).toFixed(2)}%`

function SplitSwitch({ split, onChange }: { split: Split; onChange: (s: Split) => void }) {
  return (
    <div className="seg" role="group" aria-label="test split">
      {(['random', 'spatial'] as const).map((s) => (
        <button key={s} type="button" aria-pressed={s === split} onClick={() => onChange(s)}>
          {s}
        </button>
      ))}
    </div>
  )
}

export function LabelEfficiency({ active }: { active: boolean }) {
  const [f, setF] = useState(0)
  const [split, setSplit] = useState<Split>('random')
  const ranked = [...backbones].sort((a, b) => b.acc[split][f] - a.acc[split][f])
  const best = (p: 'SSL4EO' | 'ImageNet') =>
    Math.max(...backbones.filter((b) => b.pretraining === p).map((b) => b.acc[split][f]))
  const gap = (best('SSL4EO') - best('ImageNet')) * 100

  return (
    <Window title="label_efficiency.ipynb" tint="ndvi" tools={<SplitSwitch split={split} onChange={setSplit} />}>
      <div className="p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="labels" className="text-[14px] font-[600]">
            training labels
          </label>
          <span className="font-mono text-[13px] tabular text-ink-2">
            {labelCounts[f].toLocaleString('en-US')} images ({fractions[f]})
          </span>
        </div>
        <input
          id="labels"
          type="range"
          min={0}
          max={3}
          step={1}
          value={f}
          onChange={(event) => setF(Number(event.target.value))}
          aria-valuetext={`${fractions[f]}, ${labelCounts[f]} images`}
          className="aqua-range mt-2"
        />
        <div className="mt-1 flex justify-between font-mono text-[11px] text-ink-3" aria-hidden>
          {fractions.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <ul className="mt-6 flex flex-col gap-2.5">
          {ranked.map((b) => {
            const v = b.acc[split][f]
            const ssl = b.pretraining === 'SSL4EO'
            return (
              <motion.li
                key={b.id}
                layout
                transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                className="grid grid-cols-[minmax(0,1fr)_3.4rem] items-center gap-x-3 gap-y-1 sm:grid-cols-[13.5rem_minmax(0,1fr)_3.4rem]"
              >
                <span className="truncate text-[13px] max-sm:col-span-2">
                  <span className={ssl ? 'font-[650] text-ssl' : 'font-[600] text-[#5b6578]'}>{b.pretraining}</span>
                  <span className="text-ink-2"> · {b.arch} · {b.bands}</span>
                </span>
                <div className="bar-track">
                  <div className={`bar-fill ${ssl ? 'ssl' : 'imagenet'}`} style={{ width: active ? pct(v) : '0%' }} />
                </div>
                <span className="text-right font-mono text-[13px] tabular">{(v * 100).toFixed(1)}%</span>
              </motion.li>
            )
          })}
        </ul>

        <p className="mt-6 text-[15px] leading-[1.5]">
          <span className="font-[650] text-ssl">+{gap.toFixed(1)} points</span> for self-supervised Sentinel-2
          pretraining with {labelCounts[f].toLocaleString('en-US')} labels on the {split} split.
        </p>
        <p className="mt-2 text-[12px] text-ink-3">
          Test accuracy, mean of 3 seeds, linear probe on frozen features. Bars start at 75%.
        </p>
      </div>
    </Window>
  )
}
