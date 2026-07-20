import { Link, Outlet } from '@tanstack/react-router'

export function RootLayout() {
  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <header className="navbar border-b border-base-300 bg-base-100 px-4 sm:px-8">
        <div className="flex-1">
          <Link to="/" className="text-xl font-bold tracking-tight">
            Essen · Meine Stadt
          </Link>
        </div>
        <nav className="flex gap-1" aria-label="Hauptnavigation">
          <Link to="/" className="btn btn-ghost btn-sm" activeProps={{ className: 'btn-active' }}>
            Start
          </Link>
          <Link
            to="/about"
            className="btn btn-ghost btn-sm"
            activeProps={{ className: 'btn-active' }}
          >
            Über das Projekt
          </Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export function HomePage() {
  return (
    <section className="hero min-h-[calc(100vh-65px)] px-6">
      <div className="hero-content max-w-3xl text-center">
        <div>
          <div className="badge badge-primary badge-outline mb-5">Stadt entdecken</div>
          <h1 className="text-5xl font-black sm:text-6xl">Essen, meine Stadt.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg opacity-75">
            Ein digitaler Ausgangspunkt für Orte, Geschichten und praktische Informationen aus Essen.
          </p>
          <Link to="/about" className="btn btn-primary mt-8">
            Projekt kennenlernen
          </Link>
        </div>
      </div>
    </section>
  )
}

export function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h1 className="card-title text-3xl">Über das Projekt</h1>
          <p className="mt-3 leading-7 opacity-80">
            Diese Anwendung wird zu einem übersichtlichen Stadtportal für Essen ausgebaut. Die
            Produktziele und Leitplanken stehen in der SPEC.md im Projektstamm.
          </p>
          <div className="card-actions mt-4">
            <Link to="/" className="btn btn-outline">
              Zurück zur Startseite
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-6 py-20 text-center">
      <h1 className="text-4xl font-bold">Seite nicht gefunden</h1>
      <Link to="/" className="btn btn-primary mt-8">
        Zur Startseite
      </Link>
    </div>
  )
}
