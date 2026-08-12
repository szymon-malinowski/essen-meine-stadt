import { Outlet } from '@tanstack/react-router'
import { SiteHeader } from '../organisms'

export function SiteLayout() {
  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <footer className="border-t border-base-300 bg-base-100 px-6 py-8">
        <div className="mx-auto max-w-7xl text-sm opacity-70">
          <p>Ein barrierearmes Stadtportal für Essen und Nordrhein-Westfalen.</p>
          <p className="mt-1">Ungeprüfte Inhalte werden deutlich als Platzhalter gekennzeichnet.</p>
        </div>
      </footer>
    </div>
  )
}
