import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { Window } from '../components/Window'

type Field = { id: number; ha: number; d: string; c: [number, number] }
type YearData = { scene: string; count: number; areaHa: number; fields: Field[] }
type FieldsFile = { width: number; height: number; years: Record<Year, YearData> }

const YEARS = ['2019', '2023', '2025'] as const
type Year = (typeof YEARS)[number]

/** Candidates per scene, from each year's detect_summary.json. */
const COUNTS: Record<Year, number> = { '2019': 311, '2023': 175, '2025': 144 }

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const niceDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

function YearSwitch({ year, onChange }: { year: Year; onChange: (y: Year) => void }) {
  return (
    <div className="seg" role="group" aria-label="year">
      {YEARS.map((y) => (
        <button key={y} type="button" aria-pressed={y === year} onClick={() => onChange(y)}>
          {y}
        </button>
      ))}
    </div>
  )
}

function Panel({ data, year, onYear, hot, outlines, onOutlines, failed }: {
  data: YearData | null
  year: Year
  onYear: (y: Year) => void
  hot: Field | null
  outlines: boolean
  onOutlines: (v: boolean) => void
  failed: boolean
}) {
  return (
    <div className="map-panel">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="stat-num">{data ? data.count : '—'}</div>
          <div className="stat-label">candidate fields</div>
        </div>
        <div>
          <div className="stat-num">{data ? Math.round(data.areaHa).toLocaleString('en-US') : '—'}</div>
          <div className="stat-label">hectares</div>
        </div>
      </div>

      <p className="min-h-[1.5em] font-mono text-[12.5px] text-ink-2" aria-live="polite">
        {hot ? `field #${hot.id} · ${hot.ha} ha` : data ? `scene ${niceDate(data.scene)} · hover a field` : failed ? 'could not load the outlines, reload to retry' : 'loading…'}
      </p>

      <div>
        <p className="mb-2 text-[12.5px] text-ink-3">one scene a year, so these bars are not a trend</p>
        <div className="flex flex-col gap-1">
          {YEARS.map((y) => (
            <button
              key={y}
              type="button"
              aria-pressed={y === year}
              onClick={() => onYear(y)}
              className={`grid grid-cols-[2.6rem_minmax(0,1fr)_2.4rem] items-center gap-2.5 rounded-md px-1.5 py-1 text-left transition-colors ${
                y === year ? 'bg-black/[0.06]' : 'hover:bg-black/[0.04]'
              }`}
            >
              <span className="font-mono text-[12.5px]">{y}</span>
              <span className="bar-track block h-3">
                <span className="bar-fill ssl" style={{ width: `${(COUNTS[y] / COUNTS['2019']) * 100}%` }} />
              </span>
              <span className="text-right font-mono text-[12.5px] tabular">{COUNTS[y]}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="text-[15px] leading-[1.55] text-[#454545]">
        Each outline is a field my NDVI detector proposed from one Sentinel-2 scene. Nobody has reviewed them by hand
        yet, so they are candidates, not ground truth.
      </p>
      {year === '2019' ? (
        <p className="rounded-lg bg-[#fff6d8] px-3 py-2.5 text-[14px] leading-[1.5] text-[#5a4300]">
          47 days later, on the 10 apr 2019 scene, the same detector found 162. That gap is the point of the study.
        </p>
      ) : null}

      <label className="flex cursor-pointer items-center gap-2.5 text-[14px] text-ink-2">
        <input
          type="checkbox"
          className="size-4 accent-[var(--color-aqua)]"
          checked={outlines}
          onChange={(event) => onOutlines(event.target.checked)}
        />
        show detector outlines
      </label>

      <p className="mt-auto text-[11.5px] leading-[1.5] text-ink-3">
        Base map: Sentinel-2 cloudless {year} by EOX IT Services, contains modified Copernicus Sentinel data {year},
        CC BY-NC-SA 4.0. It is a cloud-free yearly mosaic, so a field can look bare under an outline drawn from a
        greener date.
      </p>
    </div>
  )
}

export function FieldMap() {
  const section = useRef<HTMLElement>(null)
  const near = useInView(section, { once: true, margin: '400px 0px' })
  const [file, setFile] = useState<FieldsFile | null>(null)
  const [year, setYear] = useState<Year>('2023')
  const [seen, setSeen] = useState<Year[]>(['2023'])
  const [hot, setHot] = useState<Field | null>(null)
  const [outlines, setOutlines] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!near || file) return
    let alive = true
    import('../data/aljawf-fields.json')
      .then((module) => {
        if (alive) setFile(module.default as unknown as FieldsFile)
      })
      .catch(() => {
        if (alive) setFailed(true)
      })
    return () => {
      alive = false
    }
  }, [near, file])

  const choose = (y: Year) => {
    setYear(y)
    setHot(null)
    setSeen((s) => (s.includes(y) ? s : [...s, y]))
  }

  const data = file?.years[year] ?? null

  return (
    <section id="map" ref={section} className="mx-auto max-w-[1180px] px-5 pb-10 pt-6 md:pt-2">
      <div className="mb-8 max-w-[52rem]">
        <h2 className="h2">ten by ten kilometres of desert farms, from orbit</h2>
        <p className="lede mt-4 max-w-[46rem]">
          Centre-pivot fields in Al-Jawf, Saudi Arabia, run on groundwater. I built a Sentinel-2 pipeline that proposes
          candidate fields, then tested how far you can trust the count from 2019 to 2025.
        </p>
      </div>

      <Window
        title="al-jawf · sentinel-2"
        label="Al-Jawf field map"
        tools={<YearSwitch year={year} onChange={choose} />}
      >
        <div className="map-grid">
          <div className="map-stage" onMouseLeave={() => setHot(null)}>
            {near
              ? seen.map((y) => (
                  <img
                    key={y}
                    src={`/img/aljawf-${y}.webp`}
                    alt={y === year ? `Sentinel-2 cloudless mosaic of the Al-Jawf study area, ${y}` : ''}
                    aria-hidden={y !== year}
                    style={{ opacity: y === year ? 1 : 0 }}
                    decoding="async"
                  />
                ))
              : null}
            {data && outlines ? (
              <svg viewBox={`0 0 ${file!.width} ${file!.height}`} aria-hidden>
                {data.fields.map((f, i) => (
                  <path
                    key={`${year}-${f.id}`}
                    d={f.d}
                    pathLength={1}
                    className="field"
                    data-hot={hot?.id === f.id}
                    style={{ animationDelay: `${Math.min(i * 4, 900)}ms` }}
                    onMouseEnter={() => setHot(f)}
                  />
                ))}
              </svg>
            ) : null}
          </div>
          <Panel data={data} year={year} onYear={choose} hot={hot} outlines={outlines} onOutlines={(v) => {
            setOutlines(v)
            if (!v) setHot(null)
          }} failed={failed} />
        </div>
      </Window>
      <p className="win-caption">al-jawf_2019-2025 · switch the year in the title bar</p>
    </section>
  )
}
