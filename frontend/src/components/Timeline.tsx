import type { TimelineEntry } from '../data/portfolio.ts'
import { timelineAnchor } from '../utils/anchors.ts'
import { Reveal } from './Reveal.tsx'
import { Row } from './Row.tsx'
import { Section } from './Section.tsx'

type EntryKind = TimelineEntry['kind']

// Mêmes couleurs que sur le planning de l'accueil.
const kindClasses: Record<EntryKind, string> = {
  formation: 'bg-formation',
  entreprise: 'bg-entreprise',
}

const kindLabels: Record<EntryKind, string> = {
  formation: 'Formation',
  entreprise: 'Entreprise',
}

type TimelineProps = {
  /** De la plus récente à la plus ancienne. */
  entries: TimelineEntry[]
}

/** Détail du parcours. La vue d'ensemble est le planning de l'accueil (`CareerPlan`). */
export function Timeline({ entries }: TimelineProps) {
  return (
    <Section id="parcours" title="Parcours" tone="tint">
      <ol className="flex flex-col gap-10">
        {entries.map((entry) => {
          const place = [entry.organization, entry.location].filter(Boolean).join(' · ')
          return (
            <li key={entry.id} id={timelineAnchor(entry.id)} className="scroll-mt-24">
              <Reveal>
                <Row
                  aside={
                    <>
                      <p className="text-title-md">{entry.period}</p>
                      <p className="flex items-center gap-2 text-label-md text-on-surface-muted">
                        <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-xs ${kindClasses[entry.kind]}`} />
                        {kindLabels[entry.kind]}
                      </p>
                    </>
                  }
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="text-title-md">{entry.title}</h3>
                    {place && <p className="text-label-md">{place}</p>}
                    <p className="max-w-2xl pt-1 text-body-md text-pretty text-on-surface-muted">{entry.description}</p>
                  </div>
                </Row>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
