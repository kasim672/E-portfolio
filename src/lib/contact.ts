import { contact } from '../data/portfolio'

export const TOPICS = ['research internship', 'collaboration', 'project or job', 'something else'] as const
export type Topic = (typeof TOPICS)[number]

export type Enquiry = {
  name: string
  email: string
  organisation: string
  topic: Topic
  message: string
  /** Honeypot, also Formspree's server-side name: real people never fill this in. */
  _gotcha: string
}

export type SendResult = { ok: true; via: 'endpoint' | 'mail-app' } | { ok: false; error: string }

/**
 * Where enquiries go. Set VITE_CONTACT_ENDPOINT (for example a Formspree form URL)
 * in `.env.local` or in the Vercel project settings. Without it, the form opens the
 * visitor's mail app with the message filled in, so it still works.
 */
const ENDPOINT = (() => {
  const raw = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() ?? ''
  return raw.startsWith('https://') ? raw : ''
})()

export const NAME_MAX = 100
export const EMAIL_MAX = 254
export const ORG_MAX = 120
// eslint-disable-next-line no-control-regex
const clean = (s: string) => s.replace(/[\u0000-\u001f\u007f\u2028\u2029]/g, ' ').trim()

export const MESSAGE_MIN = 20
export const MESSAGE_MAX = 2000

export function validate(data: Enquiry): Partial<Record<keyof Enquiry, string>> {
  const errors: Partial<Record<keyof Enquiry, string>> = {}
  if (data.name.trim().length < 2) errors.name = 'Please add your name.'
  if (data.name.length > NAME_MAX) errors.name = `Keep your name under ${NAME_MAX} characters.`
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) errors.email = 'That email address does not look right.'
  if (data.email.length > EMAIL_MAX) errors.email = 'That email address is too long.'
  if (data.organisation.trim().length > ORG_MAX) errors.organisation = `Keep this under ${ORG_MAX} characters.`
  const length = data.message.trim().length
  if (length < MESSAGE_MIN) errors.message = `A few more words, please (at least ${MESSAGE_MIN} characters).`
  if (length > MESSAGE_MAX) errors.message = `Please keep it under ${MESSAGE_MAX} characters.`
  return errors
}

function subjectFor(data: Enquiry) {
  return `[portfolio] ${data.topic} · ${clean(data.name)}`
}

function openMailApp(data: Enquiry) {
  const body = [
    data.message.trim(),
    '',
    '—',
    `${data.name.trim()}${data.organisation.trim() ? `, ${data.organisation.trim()}` : ''}`,
    data.email.trim(),
  ].join('\n')
  let href = `mailto:${contact.email}?subject=${encodeURIComponent(subjectFor(data))}&body=${encodeURIComponent(body)}`
  if (href.length > 1900) {
    const short = `${data.message.trim().slice(0, 600)}…\n\n(message shortened: please paste the rest)\n\n— ${clean(data.name)}\n${clean(data.email)}`
    href = `mailto:${contact.email}?subject=${encodeURIComponent(subjectFor(data))}&body=${encodeURIComponent(short)}`
  }
  window.location.href = href
}

export async function sendEnquiry(data: Enquiry): Promise<SendResult> {
  if (data._gotcha) return { ok: true, via: 'endpoint' }
  if (!ENDPOINT) {
    openMailApp(data)
    return { ok: true, via: 'mail-app' }
  }
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 15_000)
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: clean(data.name),
        email: clean(data.email),
        organisation: clean(data.organisation),
        topic: data.topic,
        message: data.message.trim(),
        _subject: subjectFor(data),
        _gotcha: '',
      }),
      credentials: 'omit',
      mode: 'cors',
      signal: controller.signal,
    })
    if (!response.ok) return { ok: false, error: `The server answered ${response.status}.` }
    return { ok: true, via: 'endpoint' }
  } catch (error) {
    const aborted = error instanceof DOMException && error.name === 'AbortError'
    return { ok: false, error: aborted ? 'The request timed out.' : 'The network request failed.' }
  } finally {
    window.clearTimeout(timer)
  }
}
