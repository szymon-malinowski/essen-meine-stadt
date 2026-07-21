import { Link, type LinkProps } from '@tanstack/react-router'
import type { ReactNode } from 'react'

type ButtonLinkProps = LinkProps & {
  children: ReactNode
  variant?: 'primary' | 'outline'
  className?: string
}

const variantClasses = {
  primary: 'btn-primary',
  outline: 'btn-outline',
} as const

export function ButtonLink({
  children,
  className = '',
  variant = 'primary',
  ...linkProps
}: ButtonLinkProps) {
  return (
    <Link {...linkProps} className={`btn ${variantClasses[variant]} ${className}`.trim()}>
      {children}
    </Link>
  )
}
