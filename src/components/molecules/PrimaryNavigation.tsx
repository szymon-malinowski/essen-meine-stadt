import { Link } from '@tanstack/react-router'

const navigationItems = [
  { label: 'Start', to: '/' },
  { label: 'Über das Projekt', to: '/about' },
] as const

export function PrimaryNavigation() {
  return (
    <nav className="flex gap-1" aria-label="Hauptnavigation">
      {navigationItems.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className="btn btn-ghost btn-sm"
          activeProps={{ className: 'btn-active' }}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}
