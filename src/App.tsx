import { Badge, ButtonLink, ContentCard } from './components'
import { discoveryContent, eventContent, serviceContent } from './content'

type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
}

function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <header className="max-w-3xl">
      <Badge>{eyebrow}</Badge>
      <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-5 text-lg leading-8 opacity-75">{description}</p>
    </header>
  )
}

export function HomePage() {
  return (
    <>
      <section className="px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <PageIntro
            eyebrow="Willkommen in Essen"
            title="Essen, meine Stadt."
            description="Ein digitaler Ausgangspunkt für Orte, Geschichten, Veranstaltungen und praktische Informationen aus Essen und Nordrhein-Westfalen."
          />
          <div className="rounded-box border border-primary/20 bg-primary p-8 text-primary-content shadow-xl sm:p-10">
            <p className="text-sm font-bold uppercase tracking-widest opacity-80">Schnellzugriff</p>
            <h2 className="mt-3 text-2xl font-bold">Was möchtest du finden?</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to="/entdecken" variant="outline" className="border-current">
                Essen entdecken
              </ButtonLink>
              <ButtonLink to="/service" variant="outline" className="border-current">
                Zum Service
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-base-100 px-6 py-16" aria-labelledby="portalbereiche">
        <div className="mx-auto max-w-7xl">
          <h2 id="portalbereiche" className="text-3xl font-bold">Das Portal auf einen Blick</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {([
              ['Entdecken', 'Orte und lokale Geschichten nach Themen erkunden.', '/entdecken'],
              ['Veranstaltungen', 'Künftig geprüfte Termine mit Ort und Quelle finden.', '/veranstaltungen'],
              ['Service', 'Praktische Einstiege für den Alltag in Essen nutzen.', '/service'],
            ] as const).map(([title, text, to]) => (
              <article key={title} className="card border border-base-300 bg-base-100 shadow-sm">
                <div className="card-body">
                  <h3 className="card-title">{title}</h3>
                  <p className="leading-7 opacity-75">{text}</p>
                  <div className="card-actions mt-3">
                    <ButtonLink to={to} variant="outline">Bereich öffnen</ButtonLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function DiscoverPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
      <PageIntro
        eyebrow="Orte & Geschichten"
        title="Essen entdecken"
        description="Dieser Bereich wird zu einer verlässlichen Sammlung von Orten und Geschichten aus Essen ausgebaut. Noch ungeprüfte Themen sind klar als Platzhalter markiert."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {discoveryContent.map((content) => <ContentCard key={content.title} content={content} />)}
      </div>
    </section>
  )
}

export function EventsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
      <PageIntro
        eyebrow="Termine"
        title="Veranstaltungen in Essen"
        description="Hier erscheinen künftig aktuelle Veranstaltungen mit geprüftem Datum, Ort und nachvollziehbarer Quelle."
      />
      {eventContent.length === 0 && (
        <div className="mt-10 rounded-box border border-base-300 bg-base-100 p-8 shadow-sm" role="status">
          <h2 className="text-2xl font-bold">Noch keine geprüften Veranstaltungen</h2>
          <p className="mt-3 max-w-2xl leading-7 opacity-75">
            Eine verlässliche Veranstaltungsquelle ist noch nicht angebunden. Deshalb zeigen wir keine erfundenen oder möglicherweise veralteten Termine an.
          </p>
        </div>
      )}
    </section>
  )
}

export function ServicePage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
      <PageIntro
        eyebrow="Praktische Informationen"
        title="Service für Essen"
        description="Schnelle Orientierung für häufige Anliegen. Verweise und Kontaktdaten werden erst nach Prüfung einer offiziellen Quelle veröffentlicht."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {serviceContent.map((content) => <ContentCard key={content.title} content={content} />)}
      </div>
    </section>
  )
}

export function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <PageIntro
        eyebrow="Transparenz"
        title="Über das Projekt"
        description="„Essen – Meine Stadt“ entsteht als responsives und barrierearmes Stadtportal für Menschen aus Essen und Gäste der Stadt."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <article className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title text-2xl">Unser Anspruch</h2>
            <p className="leading-7 opacity-80">Alle Inhalte haben einen direkten Bezug zu Essen oder Nordrhein-Westfalen. Fakten werden nicht erfunden; ungeprüfte Inhalte bleiben als Platzhalter erkennbar.</p>
          </div>
        </article>
        <article className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title text-2xl">Quellen und Verantwortung</h2>
            <p className="leading-7 opacity-80">Die redaktionelle Verantwortung und freigegebene Datenquellen sind noch eine offene Produktentscheidung. Reale Inhalte erhalten vor Veröffentlichung eine nachvollziehbare Quellenangabe.</p>
          </div>
        </article>
      </div>
    </section>
  )
}

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-xl px-6 py-20 text-center">
      <p className="font-semibold text-primary">Fehler 404</p>
      <h1 className="mt-3 text-4xl font-bold">Seite nicht gefunden</h1>
      <p className="mt-4 leading-7 opacity-75">Die aufgerufene Adresse gehört nicht zu diesem Stadtportal.</p>
      <ButtonLink to="/" className="mt-8">Zur Startseite</ButtonLink>
    </section>
  )
}
