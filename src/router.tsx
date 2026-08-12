import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router'
import {
  AboutPage,
  DiscoverPage,
  EventsPage,
  HomePage,
  NotFoundPage,
  ServicePage,
} from './App.tsx'
import { SiteLayout } from './components'

const rootRoute = createRootRoute({
  component: SiteLayout,
  notFoundComponent: NotFoundPage,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutPage,
})

const discoverRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/entdecken',
  component: DiscoverPage,
})

const eventsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/veranstaltungen',
  component: EventsPage,
})

const serviceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/service',
  component: ServicePage,
})

const routeTree = rootRoute.addChildren([
  indexRoute,
  discoverRoute,
  eventsRoute,
  serviceRoute,
  aboutRoute,
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
