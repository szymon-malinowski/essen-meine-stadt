import type { PropsWithChildren } from 'react'

export function Badge({ children }: PropsWithChildren) {
  return <span className="badge badge-primary badge-outline">{children}</span>
}
