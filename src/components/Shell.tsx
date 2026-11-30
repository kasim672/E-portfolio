import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Window } from './Window'
import { about, contact, person, requirements, shipped } from '../data/portfolio'

type Tone = 'dim' | 'hot' | 'prompt'
type Line = { text: string; tone?: Tone }
type Entry = { id: number; lines: readonly Line[] }
type Ctx = { args: string; history: readonly string[]; clear: () => void }
type Command = (ctx: Ctx) => readonly Line[]

const plain = (...texts: string[]): Line[] => texts.map((text) => ({ text }))
const dim = (text: string): Line => ({ text, tone: 'dim' })

const requirementLines: Line[] = requirements.flatMap((r) => [dim(`# ${r.group}`), { text: r.items.join('  ') }])

const openLink = (url: string): void => {
  window.open(url, '_blank', 'noopener,noreferrer')
}

const OPEN_TARGETS: Record<string, () => void> = {
  github: () => openLink(contact.github),
  linkedin: () => openLink(contact.linkedin),
  email: () => {
    window.location.href = `mailto:${contact.email}`
  },
}

const mumbaiTime = (): string =>
  new Intl.DateTimeFormat('en-IN', {
    timeZone: person.timeZone,
    dateStyle: 'full',
    timeStyle: 'medium',
  }).format(new Date())

const COMMANDS: Record<string, Command> = {
  help: () => [
    ...plain(
      'help                 this list',
      'whoami               who is this',
      'ls                   list files',
      'cat <file>           about.txt, requirements.txt, contact.txt',
      'projects             things i shipped',
      'research             research results',
      'open <where>         github, linkedin or email',
      'date                 time in mumbai',
      'echo <text>          repeat text',
      'history              previous commands',
      'clear                clear the screen (ctrl+l)',
    ),
    dim('tab completes commands, up and down walk history.'),
  ],
  whoami: () => plain(person.fullName, person.role, person.school),
  ls: () => plain('about.txt  requirements.txt  contact.txt  projects/  research/'),
  projects: () => shipped.flatMap((p) => [{ text: p.name, tone: 'hot' as const }, { text: `  ${p.blurb}` }]),
  research: () =>
    plain(
      'eurosat: self-supervised resnet-50 reaches 94.0% test accuracy with 163 labels',
      "al-jawf: thresholds move one year's count by up to 124; six years of change is -18",
      'farm-qa agent: right tools in 7 of 20 questions after the fixes',
      'the lab: three pre-registered studies, runs pending',
    ),
  open: ({ args }) => {
    const target = args.trim()
    const run = OPEN_TARGETS[target]
    if (!run) return plain('usage: open github|linkedin|email')
    run()
    return plain(`opening ${target}…`)
  },
  date: () => plain(`${mumbaiTime()} (mumbai)`),
  echo: ({ args }) => plain(args),
  clear: ({ clear }) => {
    clear()
    return []
  },
  history: ({ history }) => history.map((h, i) => ({ text: `${String(i + 1).padStart(3, ' ')}  ${h}` })),
}

const FILES: Record<string, () => readonly Line[]> = {
  'about.txt': () => [
    ...plain(...about.intro),
    { text: about.craft.lead + about.craft.highlight },
    { text: about.closing },
  ],
  'requirements.txt': () => requirementLines,
  'contact.txt': () => plain(contact.email, contact.phone, contact.github, contact.linkedin),
}

COMMANDS.cat = ({ args }) => {
  const name = args.trim()
  if (!name) return plain('usage: cat <file>')
  const read = FILES[name]
  return read ? read() : plain(`cat: ${name}: no such file`)
}

const COMMAND_NAMES = [...Object.keys(COMMANDS), 'sudo']

const runSudo = (args: string): readonly Line[] => {
  if (args.trim() !== 'hire kasim') return plain('sudo: only "sudo hire kasim" is configured here')
  window.setTimeout(() => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 600)
  return plain('[sudo] password for recruiter: ********', 'access granted. opening a new message…')
}

const execute = (raw: string, history: readonly string[], clear: () => void): readonly Line[] => {
  const input = raw.trim()
  const lower = input.toLowerCase()
  if (lower === 'rm -rf /') return plain('nice try.')
  const [name = '', ...rest] = input.split(/\s+/)
  const cmd = name.toLowerCase()
  const args = lower === 'echo' || cmd === 'echo' ? input.slice(name.length).trim() : rest.join(' ').toLowerCase()
  if (cmd === 'sudo') return runSudo(args)
  const handler = Object.prototype.hasOwnProperty.call(COMMANDS, cmd) ? COMMANDS[cmd] : undefined
  if (!handler) return plain(`zsh: command not found: ${name} (try help)`)
  return handler({ args, history, clear })
}

const startup: Entry = {
  id: 0,
  lines: [
    { text: '$ cat requirements.txt', tone: 'prompt' },
    ...requirementLines,
    dim("type 'help' and press enter"),
  ],
}

export function Shell() {
  const [entries, setEntries] = useState<readonly Entry[]>([startup])
  const [history, setHistory] = useState<readonly string[]>([])
  const [value, setValue] = useState('')
  const [cursor, setCursor] = useState<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(1)

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [entries])

  const clear = () => setEntries([])

  const submit = () => {
    const raw = value.trim()
    setValue('')
    setCursor(null)
    if (!raw) return
    const nextHistory = [...history, raw]
    setHistory(nextHistory)
    const echoed: Line = { text: `$ ${raw}`, tone: 'prompt' }
    let cleared = false
    const output = execute(raw, nextHistory, () => {
      cleared = true
    })
    const entry: Entry = { id: nextId.current++, lines: [echoed, ...output] }
    setEntries((prev) => (cleared ? [] : [...prev, entry]))
  }

  const walk = (dir: -1 | 1) => {
    if (history.length === 0) return
    const base = cursor ?? history.length
    const next = Math.min(history.length, Math.max(0, base + dir))
    setCursor(next === history.length ? null : next)
    setValue(next === history.length ? '' : (history[next] ?? ''))
  }

  const complete = () => {
    const word = value.trimStart().toLowerCase()
    if (!word || word.includes(' ')) return
    const matches = COMMAND_NAMES.filter((n) => n.startsWith(word))
    if (matches.length === 1) setValue(`${matches[0]} `)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') submit()
    else if (event.key === 'ArrowUp') walk(-1)
    else if (event.key === 'ArrowDown') walk(1)
    else if (event.key === 'Tab') complete()
    else if (event.ctrlKey && event.key.toLowerCase() === 'l') clear()
    else return
    event.preventDefault()
  }

  return (
    <Window title="kasim — zsh" variant="dark" className="h-full">
      <div className="term" onClick={() => inputRef.current?.focus()}>
        <div ref={logRef} role="log" aria-live="polite" style={{ maxHeight: 360, overflow: 'auto' }}>
          {entries.map((entry) =>
            entry.lines.map((line, i) => (
              <div key={`${entry.id}-${i}`} className={line.tone}>
                {line.text}
              </div>
            )),
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span className="prompt">$&nbsp;</span>
          <input
            ref={inputRef}
            aria-label="terminal command"
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              setCursor(null)
            }}
            onKeyDown={onKeyDown}
            className="caret"
            style={{
              flex: 1,
              minWidth: 0,
              background: 'transparent',
              border: 0,
              outline: 0,
              color: 'inherit',
              font: 'inherit',
              caretColor: '#7fd18b',
            }}
          />
        </div>
      </div>
    </Window>
  )
}
