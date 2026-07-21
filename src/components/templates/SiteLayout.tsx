import { Outlet } from '@tanstack/react-router'
import { SiteHeader } from '../organisms'

export function SiteLayout() {
  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <SiteHeader />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
