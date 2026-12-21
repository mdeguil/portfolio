import type { TimelineEntry } from '../data/portfolio.ts'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'

type TimelineProps = {
  entries: TimelineEntry[]
}

export function Timeline({ entries }: TimelineProps) {
  return (
    <Section id="parcours" title="Parcours" spacing="spacious">
      <div className="relative ml-2">
        {/* Ligne cyan qui suit la lecture, par-dessus la bordure grise de la liste. */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-primary print:hidden motion-safe:animate-timeline-fill"
        />
        <ol className="flex flex-col gap-8 border-l border-outline md:gap-10">
          {entries.map((entry, index) => {
            const isLatest = index === 0
            const place = [entry.organization, entry.location].filter(Boolean).join(' · ')

            return (
              <li key={entry.id} className="relative pl-6 md:pl-8">
                <span
                  aria-hidden="true"
                  className={`absolute top-2 -left-1.5 h-3 w-3 rounded-full border-2 border-surface ${isLatest ? 'bg-primary' : 'bg-outline-strong'}`}
                />
                <Reveal>
                  <div className="flex flex-col gap-1">
                    <p
                      className={`text-label-sm tabular-nums ${isLatest ? 'text-primary' : 'text-on-surface-muted'}`}
                    >
                      {entry.period}
                    </p>
                    <h3 className="text-title-md text-on-surface">{entry.title}</h3>
                    {place && <p className="text-label-md text-on-surface-muted">{place}</p>}
                    <p className="pt-1 text-body-md text-on-surface-muted">{entry.description}</p>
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
