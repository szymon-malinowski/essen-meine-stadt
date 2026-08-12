import type { PortalContent } from '../../content'
import { Badge } from '../atoms'

type ContentCardProps = {
  content: PortalContent
}

export function ContentCard({ content }: ContentCardProps) {
  return (
    <article className="card h-full border border-base-300 bg-base-100 shadow-sm">
      {content.image && (
        <figure className="aspect-[16/9] overflow-hidden bg-base-300">
          <img
            src={content.image.src}
            alt={content.image.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </figure>
      )}
      <div className="card-body gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{content.category}</Badge>
          {content.status === 'placeholder' && (
            <span className="badge badge-warning badge-outline">Redaktioneller Platzhalter</span>
          )}
        </div>
        <div>
          <h2 className="card-title text-xl">{content.title}</h2>
          <p className="mt-2 leading-7 opacity-80">{content.summary}</p>
        </div>
        <dl className="mt-auto grid gap-2 border-t border-base-300 pt-4 text-sm">
          <div>
            <dt className="font-semibold">Ort</dt>
            <dd className="opacity-75">{content.location}</dd>
          </div>
          {content.period && (
            <div>
              <dt className="font-semibold">Zeitraum</dt>
              <dd className="opacity-75">{content.period}</dd>
            </div>
          )}
          <div>
            <dt className="font-semibold">Quelle</dt>
            <dd className="opacity-75">{content.source}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
