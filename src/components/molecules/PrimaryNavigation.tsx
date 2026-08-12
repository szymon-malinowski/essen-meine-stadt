import { Link } from '@tanstack/react-router'

const navigationItems = [
  { label: 'Start', to: '/' },
  { label: 'Entdecken', to: '/entdecken' },
  { label: 'Veranstaltungen', to: '/veranstaltungen' },
  { label: 'Service', to: '/service' },
  { label: 'Über das Projekt', to: '/about' },
] as const

export function PrimaryNavigation() {
  return (
    <nav className="flex max-w-full gap-1 overflow-x-auto pb-1 sm:pb-0" aria-label="Hauptnavigation">
      {navigationItems.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className="btn btn-ghost btn-sm shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
          activeProps={{ className: 'btn-active' }}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}
