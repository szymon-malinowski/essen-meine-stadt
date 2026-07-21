import { Link } from '@tanstack/react-router'
import { PrimaryNavigation } from '../molecules'

export function SiteHeader() {
  return (
    <header className="navbar border-b border-base-300 bg-base-100 px-4 sm:px-8">
      <div className="flex-1">
        <Link to="/" className="text-xl font-bold tracking-tight">
          Essen · Meine Stadt
        </Link>
      </div>
      <PrimaryNavigation />
    </header>
  )
}
