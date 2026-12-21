import type { TimelineEntry } from '../data/portfolio.ts'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'

type TimelineProps = {
  entries: TimelineEntry[]
}

type EntryState = 'current' | 'past'

const markerClasses: Record<EntryState, string> = {
  current: 'bg-primary',
  past: 'bg-progress',
}

const levelClasses: Record<EntryState, string> = {
  current: 'text-primary',
  past: 'text-on-surface-muted',
}

/**
 * Parcours en niveaux : les entrées arrivent de la plus récente à la plus ancienne,
 * la plus ancienne est le niveau 1 et la plus récente, mise en avant, le niveau actuel.
 */
export function Timeline({ entries }: TimelineProps) {
  return (
    <Section id="parcours" title="Parcours" kicker="Progression">
      <div className="relative">
        {/* Chemin en pointillés, recouvert en vert au fil de la lecture. */}
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2 w-1 bg-[repeating-linear-gradient(to_bottom,var(--color-outline)_0_8px,transparent_8px_16px)] print:hidden"
        />
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2 w-1 origin-top scale-y-0 bg-[repeating-linear-gradient(to_bottom,var(--color-progress)_0_8px,transparent_8px_16px)] print:hidden motion-safe:animate-timeline-fill"
        />
        <ol className="flex flex-col gap-12 md:gap-14">
          {entries.map((entry, index) => {
            const state: EntryState = index === 0 ? 'current' : 'past'
            const level = entries.length - index
            const place = [entry.organization, entry.location].filter(Boolean).join(' · ')

            return (
              <li key={entry.id} className="relative pl-12 md:pl-16">
                {/* Repère hors du <Reveal> : un parent animé avec `transform` décalerait sa position. */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1 left-0 h-5 w-5 pixel-border ${markerClasses[state]}`}
                />
                <Reveal>
                  <div className="flex flex-col gap-2 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-10">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:flex-col md:items-start">
                      <p className={`flex items-center gap-2 font-pixel text-pixel-sm uppercase ${levelClasses[state]}`}>
                        Niveau {level}
                        {state === 'current' && (
                          <span className="bg-primary px-1.5 pt-0.5 pb-1 text-on-primary">Actuel</span>
                        )}
                      </p>
                      <p className="font-display text-label-lg text-on-surface tabular-nums">{entry.period}</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-title-md text-on-surface md:text-title-lg">{entry.title}</h3>
                      {place && <p className="text-label-md text-primary">{place}</p>}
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
