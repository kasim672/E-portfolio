import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { FolderArt } from '../../components/DeskBits'
import { Window } from '../../components/Window'
import { lab } from '../../data/portfolio'

export function LabList() {
  const [open, setOpen] = useState(0)

  return (
    <Window title="~/lab" tint="rose">
      <div className="grid grid-cols-[18px_minmax(0,1fr)_auto] gap-2.5 border-b border-line px-4 py-2 text-[11.5px] text-ink-3">
        <span />
        <span>name</span>
        <span>status</span>
      </div>
      <ul>
        {lab.map((study, i) => {
          const expanded = open === i
          return (
            <li key={study.name} className="border-b border-line last:border-b-0">
              <button
                type="button"
                className="finder-row"
                aria-expanded={expanded}
                aria-controls={`lab-${i}`}
                onClick={() => setOpen(expanded ? -1 : i)}
              >
                <ChevronRight
                  size={15}
                  strokeWidth={2.4}
                  aria-hidden
                  className={`text-ink-3 transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`}
                />
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className="hidden shrink-0 sm:block" aria-hidden>
                    <FolderArt width={22} hue={i === 0 ? 'coral' : i === 1 ? 'green' : 'blue'} />
                  </span>
                  <span className="text-[14.5px] font-[600] leading-[1.3] sm:truncate">{study.name}</span>
                </span>
                <span className="status">runs pending</span>
              </button>
              {expanded ? (
                <div id={`lab-${i}`} className="px-5 pb-5 pl-[46px] text-[14px] leading-[1.55]">
                  <p className="text-ink">{study.question}</p>
                  <ul className="mt-3 flex flex-col gap-1.5 text-ink-2">
                    {study.hypotheses.map((h) => (
                      <li key={h} className="grid grid-cols-[1.1rem_minmax(0,1fr)]">
                        <span className="mt-[0.62em] size-[5px] rounded-full bg-ink-3" aria-hidden />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[13px] text-ink-3">built and tested: {study.built}</p>
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>
    </Window>
  )
}
