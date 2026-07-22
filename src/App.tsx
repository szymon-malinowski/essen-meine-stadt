import { Badge, ButtonLink } from './components'

export function HomePage() {
  return (
    <section className="hero min-h-[calc(100vh-65px)] px-6">
      <div className="hero-content max-w-3xl text-center">
        <div>
          <div className="mb-5">
            <Badge>Stadt entdecken</Badge>
          </div>
          <h1 className="text-5xl font-black sm:text-6xl">Essen, meine Stadt.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg opacity-75">
            Ein digitaler Ausgangspunkt für Orte, Geschichten und praktische Informationen aus
            Essen und Nordrhein-Westfalen.
          </p>
          <ButtonLink to="/about" className="mt-8">
            Projekt kennenlernen
          </ButtonLink>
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
            Diese Anwendung wird zu einem übersichtlichen Stadtportal für Essen und relevante
            Themen aus Nordrhein-Westfalen ausgebaut. Inhalte außerhalb von NRW sind nicht Teil des
            Projekts. Die Produktziele und Leitplanken stehen in der SPEC.md im Projektstamm.
          </p>
          <div className="card-actions mt-4">
            <ButtonLink to="/" variant="outline">
              Zurück zur Startseite
            </ButtonLink>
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
      <ButtonLink to="/" className="mt-8">
        Zur Startseite
      </ButtonLink>
    </div>
  )
}
