import type { TimelineEntry } from '../data/portfolio.ts'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'

type TimelineProps = {
  entries: TimelineEntry[]
}

type EntryState = 'current' | 'past'

// Chaque point apparaît en arrivant à l'écran (`animate-dot-pop`, lié au défilement).
const dotClasses: Record<EntryState, string> = {
  current: 'border-primary bg-primary',
  past: 'border-outline-strong bg-surface',
}

/**
 * Parcours présenté comme un historique Git : de la plus récente à la plus ancienne étape,
 * la plus récente (mise en avant) porte l'étiquette HEAD.
 */
export function Timeline({ entries }: TimelineProps) {
  return (
    <Section id="parcours" title="Parcours" prompt="Quel est ton parcours ?">
      <div className="relative">
        {/* Ligne de l'historique, qui se colore au fil de la lecture. */}
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-0.5 rounded-full bg-outline" />
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[5px] w-0.5 origin-top scale-y-0 rounded-full bg-primary print:hidden motion-safe:animate-timeline-fill"
        />
        <ol className="flex flex-col gap-10 md:gap-12">
          {entries.map((entry, index) => {
            const state: EntryState = index === 0 ? 'current' : 'past'
            const place = [entry.organization, entry.location].filter(Boolean).join(' · ')

            return (
              <li key={entry.id} className="relative pl-9 md:pl-12">
                {/* Point hors du <Reveal> : un parent animé avec `transform` décalerait sa position. */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 left-0 h-3 w-3 rounded-full border-2 motion-safe:animate-dot-pop ${dotClasses[state]}`}
                />
                {/* Étape en cours : le point bat comme celui de l'en-tête. */}
                {state === 'current' && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 left-0 h-3 w-3 rounded-full motion-safe:animate-pulse-dot print:hidden"
                  />
                )}
                <Reveal from="left">
                  <div className="flex flex-col gap-2 md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:items-baseline md:gap-x-10">
                    <p className="flex flex-wrap items-center content-start gap-2 font-mono text-code-md text-on-surface-muted tabular-nums">
                      {entry.period}
                      {state === 'current' && (
                        <span className="rounded-sm bg-primary px-1.5 py-0.5 text-code-sm font-semibold text-on-primary">
                          HEAD
                        </span>
                      )}
                    </p>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-title-lg text-on-surface">{entry.title}</h3>
                      {place && <p className="font-mono text-code-md text-primary">{place}</p>}
                      <p className="max-w-2xl pt-2 text-body-md text-pretty text-on-surface-muted">
                        {entry.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
