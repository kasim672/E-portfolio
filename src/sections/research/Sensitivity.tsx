import { useState } from 'react'
import { Window } from '../../components/Window'
import { sensitivity } from '../../data/sensitivity'

const NDVI = [0.25, 0.3, 0.35]
const CIRC = [0.45, 0.55, 0.65]
const all = sensitivity.flatMap((y) => y.cells.map((c) => c.n))
const LO = Math.min(...all)
const HI = Math.max(...all)

/** Sand (few fields) to irrigated green (many fields). */
function shade(n: number) {
  const t = (n - LO) / (HI - LO)
  const mix = (a: number, b: number) => Math.round(a + (b - a) * t)
  const rgb = [mix(244, 38), mix(231, 128), mix(207, 74)]
  return { background: `rgb(${rgb.join(' ')})`, color: t > 0.5 ? '#fff' : '#3d3218' }
}

export function Sensitivity() {
  const [i, setI] = useState(0)
  const year = sensitivity[i]
  const counts = year.cells.map((c) => c.n)
  const min = Math.min(...counts)
  const max = Math.max(...counts)
  const first = sensitivity[0].cells.find((c) => c.isDefault)!.n
  const last = sensitivity[sensitivity.length - 1].cells.find((c) => c.isDefault)!.n

  return (
    <Window title="threshold_sensitivity.csv" tint="sand">
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="year">
          {sensitivity.map((y, k) => (
            <button
              key={y.year}
              type="button"
              aria-pressed={k === i}
              onClick={() => setI(k)}
              className={`h-7 rounded-md px-2.5 font-mono text-[12.5px] transition-colors ${
                k === i ? 'bg-ink text-white' : 'bg-[#efefed] text-ink-2 hover:bg-[#e4e4e1]'
              }`}
            >
              {y.year}
            </button>
          ))}
        </div>

        <div className="heat mt-6" role="table" aria-label={`candidate fields in ${year.year} by threshold`}>
          <div role="row" className="contents">
            <span role="columnheader" className="self-end text-[11.5px] text-ink-3">
              ndvi ⁄ circ.
            </span>
            {CIRC.map((c) => (
              <span key={c} role="columnheader" className="pb-1 text-center font-mono text-[12px] text-ink-2">
                {c.toFixed(2)}
              </span>
            ))}
          </div>
          {NDVI.map((t) => (
            <div key={t} role="row" className="contents">
              <span role="rowheader" className="self-center pr-2 font-mono text-[12px] text-ink-2">
                {t.toFixed(2)}
              </span>
              {CIRC.map((c) => {
                const cell = year.cells.find((x) => x.ndvi === t && x.circ === c)!
                return (
                  <div
                    key={c}
                    role="cell"
                    className="heat-cell"
                    data-default={cell.isDefault}
                    style={shade(cell.n)}
                    title={`${cell.n} fields, ${cell.ha.toLocaleString('en-US')} ha`}
                  >
                    {cell.n}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5">
          <div>
            <dt className="text-[12.5px] text-ink-3">spread in {year.year}, from two thresholds</dt>
            <dd className="mt-1 font-mono text-[22px] font-[600] tabular">
              {max - min}{' '}
              <span className="block text-[13px] font-[400] text-ink-3 sm:inline">({min} to {max})</span>
            </dd>
          </div>
          <div>
            <dt className="text-[12.5px] text-ink-3">change 2019 to 2025, default settings</dt>
            <dd className="mt-1 font-mono text-[22px] font-[600] tabular">
              {last - first}{' '}
              <span className="block text-[13px] font-[400] text-ink-3 sm:inline">({first} to {last})</span>
            </dd>
          </div>
        </dl>
        <p className="mt-4 text-[12px] text-ink-3">
          Scene {year.scene}. Outlined cell: default settings (ndvi 0.30, min circularity 0.55). Unreviewed detector output.
        </p>
      </div>
    </Window>
  )
}
