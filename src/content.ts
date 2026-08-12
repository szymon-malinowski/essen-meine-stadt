export type PortalContent = {
  title: string
  summary: string
  category: string
  location: string
  image?: {
    src: string
    alt: string
  }
  source: string
  period?: string
  status: 'placeholder' | 'verified'
}

export const discoveryContent: PortalContent[] = [
  {
    title: 'Industriekultur entdecken',
    summary:
      'Hier entsteht eine redaktionell geprüfte Auswahl von Orten zur Industriegeschichte Essens.',
    category: 'Geschichte & Kultur',
    location: 'Essen',
    image: {
      src: '/images/entdecken/industriekultur-essen.png',
      alt: 'KI-generiertes Symbolbild einer begrünten Industrieanlage mit Backsteingebäuden und Förderturm in Essen',
    },
    source: 'Quelle wird vor Veröffentlichung ergänzt.',
    status: 'placeholder',
  },
  {
    title: 'Grüne Orte und Wasser',
    summary:
      'Geplant sind verlässliche Hinweise auf Parks, Wege und Ziele am Wasser im Essener Stadtgebiet.',
    category: 'Natur & Freizeit',
    location: 'Essen',
    image: {
      src: '/images/entdecken/baldeneysee-essen.png',
      alt: 'KI-generiertes Symbolbild des Baldeneysees mit bewaldetem Ufer und zwei Segelbooten',
    },
    source: 'Quelle wird vor Veröffentlichung ergänzt.',
    status: 'placeholder',
  },
  {
    title: 'Geschichten aus den Stadtteilen',
    summary:
      'Dieser Bereich soll lokale Perspektiven aus Essens Stadtteilen zugänglich machen.',
    category: 'Stadtleben',
    location: 'Essen',
    image: {
      src: '/images/entdecken/stadtteilleben-essen.png',
      alt: 'KI-generiertes Symbolbild einer grünen Essener Wohnstraße mit Fahrrädern nach einem Regenschauer',
    },
    source: 'Redaktionelle Quellen sind noch festzulegen.',
    status: 'placeholder',
  },
]

export const eventContent: PortalContent[] = []

export const serviceContent: PortalContent[] = [
  {
    title: 'Anliegen bei der Stadt',
    summary:
      'Hier werden künftig geprüfte Verweise zu häufig benötigten kommunalen Dienstleistungen gebündelt.',
    category: 'Verwaltung',
    location: 'Essen',
    source: 'Offizielle Zielseiten werden vor Veröffentlichung geprüft.',
    status: 'placeholder',
  },
  {
    title: 'Unterwegs in Essen',
    summary:
      'Geplant sind verlässliche Einstiege zu Mobilität und öffentlichem Nahverkehr in Essen und NRW.',
    category: 'Mobilität',
    location: 'Essen und Nordrhein-Westfalen',
    source: 'Offizielle Verkehrsquellen werden noch angebunden.',
    status: 'placeholder',
  },
  {
    title: 'Hilfe und wichtige Kontakte',
    summary:
      'Dieser Bereich wird nach redaktioneller Prüfung um kommunale Anlaufstellen ergänzt.',
    category: 'Orientierung',
    location: 'Essen',
    source: 'Kontaktdaten sind noch nicht freigegeben.',
    status: 'placeholder',
  },
]
