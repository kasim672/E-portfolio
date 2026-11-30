import { useId, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, LoaderCircle, Mail, Send } from 'lucide-react'
import { Window } from '../components/Window'
import { contact } from '../data/portfolio'
import { MESSAGE_MAX, sendEnquiry, TOPICS, validate, type Enquiry } from '../lib/contact'

const EMPTY: Enquiry = { name: '', email: '', organisation: '', topic: 'research internship', message: '', website: '' }
type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent'; via: 'endpoint' | 'mail-app' } | { kind: 'error'; error: string }

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="mail-row">
      <label htmlFor={id} className="mail-label">
        {label}
      </label>
      <div className="min-w-0 flex-1">
        {children}
        {error ? (
          <p id={`${id}-error`} className="mail-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export function ContactForm() {
  const uid = useId()
  const [data, setData] = useState<Enquiry>(EMPTY)
  const [touched, setTouched] = useState<Partial<Record<keyof Enquiry, boolean>>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const errors = validate(data)
  const show = (key: keyof Enquiry) => (touched[key] ? errors[key] : undefined)
  const set = <K extends keyof Enquiry>(key: K, value: Enquiry[K]) => setData((d) => ({ ...d, [key]: value }))
  const blur = (key: keyof Enquiry) => () => setTouched((t) => ({ ...t, [key]: true }))
  const ids = { name: `${uid}-name`, email: `${uid}-email`, org: `${uid}-org`, message: `${uid}-message` }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setTouched({ name: true, email: true, organisation: true, message: true })
    if (Object.keys(errors).length || status.kind === 'sending') return
    setStatus({ kind: 'sending' })
    const result = await sendEnquiry(data)
    if (result.ok) {
      setStatus({ kind: 'sent', via: result.via })
      if (result.via === 'endpoint') {
        setData(EMPTY)
        setTouched({})
      }
    } else {
      setStatus({ kind: 'error', error: result.error })
    }
  }

  const sending = status.kind === 'sending'
  const left = MESSAGE_MAX - data.message.length

  return (
    <div className="mx-auto mt-14 max-w-[780px]">
      <Window
        title="New Message"
        titleIcon={<Mail size={13} strokeWidth={2.2} aria-hidden className="text-ink-3" />}
        label="contact form"
      >
        <form noValidate onSubmit={onSubmit} aria-describedby={`${uid}-hint`}>
          <div className="mail-toolbar">
            <button type="submit" className="gel gel-blue gel-sm" disabled={sending}>
              {sending ? (
                <LoaderCircle size={14} strokeWidth={2.4} aria-hidden className="animate-spin" />
              ) : (
                <Send size={14} strokeWidth={2.4} aria-hidden />
              )}
              {sending ? 'sending' : 'send'}
            </button>
            <span id={`${uid}-hint`} className="text-[12.5px] text-ink-3">
              all fields except organisation are required
            </span>
          </div>

          <div className="mail-row">
            <span className="mail-label">to</span>
            <span className="mail-to">
              Kasim Ghanchi <span className="text-ink-3">&lt;{contact.email}&gt;</span>
            </span>
          </div>

          <Field id={ids.name} label="from" error={show('name')}>
            <input
              id={ids.name}
              className="mail-input"
              autoComplete="name"
              placeholder="your name"
              value={data.name}
              onChange={(e) => set('name', e.target.value)}
              onBlur={blur('name')}
              aria-invalid={!!show('name')}
              aria-describedby={show('name') ? `${ids.name}-error` : undefined}
              required
            />
          </Field>

          <Field id={ids.email} label="reply to" error={show('email')}>
            <input
              id={ids.email}
              type="email"
              className="mail-input"
              autoComplete="email"
              inputMode="email"
              placeholder="you@university.edu"
              value={data.email}
              onChange={(e) => set('email', e.target.value)}
              onBlur={blur('email')}
              aria-invalid={!!show('email')}
              aria-describedby={show('email') ? `${ids.email}-error` : undefined}
              required
            />
          </Field>

          <Field id={ids.org} label="lab / org" error={show('organisation')}>
            <input
              id={ids.org}
              className="mail-input"
              autoComplete="organization"
              placeholder="optional"
              value={data.organisation}
              onChange={(e) => set('organisation', e.target.value)}
              onBlur={blur('organisation')}
              aria-invalid={!!show('organisation')}
            />
          </Field>

          <fieldset className="mail-row">
            <legend className="sr-only">what is this about?</legend>
            <span className="mail-label" aria-hidden>
              subject
            </span>
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map((topic) => (
                <label key={topic} className="topic-chip">
                  <input
                    type="radio"
                    name={`${uid}-topic`}
                    value={topic}
                    checked={data.topic === topic}
                    onChange={() => set('topic', topic)}
                    className="sr-only"
                  />
                  {topic}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="px-5 pb-2 pt-4">
            <label htmlFor={ids.message} className="sr-only">
              message
            </label>
            <textarea
              id={ids.message}
              className="mail-body"
              rows={7}
              maxLength={MESSAGE_MAX}
              placeholder="Hi Kasim, I'm working on… and wondered whether…"
              value={data.message}
              onChange={(e) => set('message', e.target.value)}
              onBlur={blur('message')}
              aria-invalid={!!show('message')}
              aria-describedby={show('message') ? `${ids.message}-error` : undefined}
              required
            />
            <div className="flex items-start justify-between gap-4 pb-2">
              <div>
                {show('message') ? (
                  <p id={`${ids.message}-error`} className="mail-error" role="alert">
                    {show('message')}
                  </p>
                ) : null}
              </div>
              <span className={`shrink-0 font-mono text-[11.5px] tabular ${left < 100 ? 'text-[#b5560b]' : 'text-ink-3'}`}>
                {left} left
              </span>
            </div>
          </div>

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={data.website}
            onChange={(e) => set('website', e.target.value)}
            className="absolute -left-[9999px] size-px opacity-0"
            aria-hidden
          />

          <div className="min-h-[52px] border-t border-line px-5 py-3.5" aria-live="polite">
            <AnimatePresence mode="wait">
              {status.kind === 'sent' ? (
                <motion.p
                  key="sent"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-[14px] font-[600] text-ssl"
                >
                  <Check size={16} strokeWidth={2.6} aria-hidden />
                  {status.via === 'endpoint'
                    ? 'sent. thank you, i will reply to the address you gave.'
                    : 'your mail app should open with the message ready to send.'}
                </motion.p>
              ) : status.kind === 'error' ? (
                <motion.p key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[14px] text-[#b42318]">
                  {status.error} Try again, or email{' '}
                  <a className="underline" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>{' '}
                  directly.
                </motion.p>
              ) : (
                <motion.p key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[13px] text-ink-3">
                  i read everything that comes in, and reply from {contact.email}.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </form>
      </Window>
      <p className="win-caption">new_message.eml</p>
    </div>
  )
}
