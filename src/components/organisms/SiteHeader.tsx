import { Link } from '@tanstack/react-router'
import { PrimaryNavigation } from '../molecules'

export function SiteHeader() {
  return (
    <header className="border-b border-base-300 bg-base-100 px-4 py-3 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 lg:flex-row lg:items-center">
        <Link
          to="/"
          className="text-xl font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Essen · Meine Stadt
        </Link>
        <div className="min-w-0 lg:ml-auto">
          <PrimaryNavigation />
        </div>
      </div>
    </header>
  )
}
