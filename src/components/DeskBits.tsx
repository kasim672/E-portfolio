import { useId, type ReactNode } from 'react'

/** Aqua-era folder, drawn as SVG. */
export function FolderArt({ hue = 'blue', width = 64 }: { hue?: 'blue' | 'green' | 'coral'; width?: number }) {
  const gradientId = useId()
  const fills = {
    blue: ['#9fd0ff', '#5aa8f2', '#3d8ee0'],
    green: ['#bfe8a6', '#78c15a', '#5aa640'],
    coral: ['#ffc2b3', '#f2846c', '#de6a51'],
  }[hue]
  return (
    <svg className="icon-art" width={width} height={(width * 52) / 64} viewBox="0 0 64 52" aria-hidden>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={fills[0]} />
          <stop offset="1" stopColor={fills[1]} />
        </linearGradient>
      </defs>
      <path d="M4 8a4 4 0 0 1 4-4h14l6 6h28a4 4 0 0 1 4 4v4H4Z" fill={fills[2]} />
      <rect x="2" y="14" width="60" height="36" rx="5" fill={`url(#${gradientId})`} />
      <rect x="2" y="14" width="60" height="9" rx="5" fill="#fff" opacity="0.28" />
    </svg>
  )
}

/** A document with a folded corner and a type badge. */
export function FileArt({ badge }: { badge: string }) {
  return (
    <svg className="icon-art" width="48" height="60" viewBox="0 0 48 60" aria-hidden>
      <path d="M4 2h28l12 12v42a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" fill="#fff" stroke="#c9c9c9" />
      <path d="M32 2v10a2 2 0 0 0 2 2h10" fill="#eee" stroke="#c9c9c9" />
      <rect x="8" y="38" width="32" height="13" rx="3" fill="#ee4c2c" />
      <text x="24" y="47.6" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff" fontFamily="var(--font-mono)">
        {badge}
      </text>
    </svg>
  )
}

type DeskIconProps = {
  art: ReactNode
  label: string
  href?: string
}

export function DeskIcon({ art, label, href }: DeskIconProps) {
  const body = (
    <>
      {art}
      <span className="icon-label">{label}</span>
    </>
  )
  return href ? (
    <a className="icon" href={href} draggable={false}>
      {body}
    </a>
  ) : (
    <div className="icon">{body}</div>
  )
}

export function NameTag({ name }: { name: string }) {
  return (
    <div className="nametag" aria-label={`hello, my name is ${name}`} role="img">
      <div className="nametag-head" aria-hidden>
        <div className="nametag-hello">HELLO</div>
        <div className="nametag-small">my name is</div>
      </div>
      <div className="nametag-name" aria-hidden>
        {name}
      </div>
    </div>
  )
}

export function StickyNote({ children }: { children: ReactNode }) {
  return <div className="sticky">{children}</div>
}
