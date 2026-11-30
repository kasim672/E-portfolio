import type { CSSProperties, ReactNode } from 'react'
import { Minus, Plus, X } from 'lucide-react'

export type Tint = 'coral' | 'lilac' | 'reef' | 'rose' | 'ndvi' | 'sand' | 'sky' | 'mint'

type WindowProps = {
  title: ReactNode
  children: ReactNode
  tint?: Tint
  variant?: 'light' | 'dark' | 'notes'
  titleIcon?: ReactNode
  /** Content placed at the right of the title bar (title then sits centred in the rest). */
  tools?: ReactNode
  /** Makes the red light a real "close" button. */
  onClose?: () => void
  className?: string
  style?: CSSProperties
  label?: string
}

export function Window({
  title,
  children,
  tint,
  variant = 'light',
  titleIcon,
  tools,
  onClose,
  className = '',
  style,
  label,
}: WindowProps) {
  const variantClass = variant === 'dark' ? 'win-dark' : variant === 'notes' ? 'win-notes' : ''
  const barStyle = tint ? ({ '--tint': `var(--color-tint-${tint})` } as CSSProperties) : undefined

  return (
    <div className={`win ${variantClass} ${className}`} style={style} role={label ? 'group' : undefined} aria-label={label}>
      <div className="win-bar" style={barStyle}>
        <div className="lights">
          {onClose ? (
            <button
              type="button"
              className="light"
              aria-label="close window"
              onClick={onClose}
              onPointerDown={(event) => event.stopPropagation()}
            >
              <X size={8} strokeWidth={3} aria-hidden />
            </button>
          ) : (
            <span className="light" aria-hidden>
              <X size={8} strokeWidth={3} />
            </span>
          )}
          <span className="light light-yellow" aria-hidden>
            <Minus size={8} strokeWidth={3} />
          </span>
          <span className="light light-green" aria-hidden>
            <Plus size={8} strokeWidth={3} />
          </span>
        </div>
        <div className="win-title">
          {titleIcon}
          <span>{title}</span>
        </div>
        {tools ? <div className="win-tools">{tools}</div> : null}
      </div>
      {children}
    </div>
  )
}
