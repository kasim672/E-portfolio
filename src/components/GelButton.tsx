import type { ReactNode } from 'react'

type GelButtonProps = {
  href: string
  children: ReactNode
  tone?: 'blue' | 'white'
  size?: 'md' | 'sm'
  icon?: ReactNode
  external?: boolean
  className?: string
}

export function GelButton({
  href,
  children,
  tone = 'blue',
  size = 'md',
  icon,
  external = false,
  className = '',
}: GelButtonProps) {
  return (
    <a
      href={href}
      className={`gel gel-${tone} ${size === 'sm' ? 'gel-sm' : ''} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {icon}
      {children}
    </a>
  )
}
