import type { CSSProperties } from 'react'
import type { TimelineEntry } from '../data/portfolio.ts'
import { useInView } from '../hooks/useInView.ts'
import { timelineScale } from '../utils/timelineScale.ts'
import { Section } from './Section.tsx'

const today = new Date()

type EntryKind = TimelineEntry['kind']

const kindClasses: Record<EntryKind, string> = {
  formation: 'bg-primary',
  stage: 'bg-skin',
}

const kindLabels: Record<EntryKind, string> = {
  formation: 'Formation',
  stage: 'Stage',
}

const kinds: EntryKind[] = ['formation', 'stage']

const gridClasses = 'md:grid md:grid-cols-[1fr_1.1fr] md:gap-12'

type TimelineRowProps = {
  entry: TimelineEntry
  isLatest: boolean
  bar: { left: number; width: number }
  years: { year: number; left: number }[]
}

function TimelineRow({ entry, isLatest, bar, years }: TimelineRowProps) {
  const { ref, isInView } = useInView<HTMLLIElement>(0.4)
  const place = [entry.organization, entry.location].filter(Boolean).join(' · ')

  return (
    <li ref={ref} className={`${gridClasses} ${isInView ? '[--play:running]' : '[--play:paused]'}`}>
      <div className="relative flex flex-col gap-1 pb-9 pl-5 md:py-5 md:pl-0">
        {/* Sur mobile, la frise n'aurait pas la place d'être lisible : la couleur seule indique le type. */}
        <span
          aria-hidden="true"
          className={`absolute top-1 bottom-9 left-0 w-1.5 rounded-full md:hidden ${kindClasses[entry.kind]}`}
        />
        <p className={`text-label-md tabular-nums ${isLatest ? 'text-primary' : 'text-on-surface-muted'}`}>
          {entry.period}
        </p>
        <h3 className="text-title-md text-on-surface">{entry.title}</h3>
        {place && <p className="text-label-md text-on-surface">{place}</p>}
        <p className="pt-1 text-body-md text-pretty text-on-surface-muted">{entry.description}</p>
      </div>

      {/* Bande de la frise : les traits d'année se prolongent d'une ligne à l'autre. */}
      <div aria-hidden="true" className="relative hidden md:block">
        {years.map(({ year, left }) => (
          <span key={year} style={{ left: `${left}%` }} className="absolute inset-y-0 border-l border-outline" />
        ))}
        <span
          style={{ left: `${bar.left}%`, width: `${bar.width}%`, '--delay': '150ms' } as CSSProperties}
          className={`absolute top-6 h-10 origin-left rounded-md motion-safe:animate-bar print:animate-none ${kindClasses[entry.kind]} ${entry.end ? '' : 'rounded-r-none mask-r-from-40%'}`}
        />
      </div>
    </li>
  )
}

type TimelineProps = {
  /** De la plus récente à la plus ancienne. */
  entries: TimelineEntry[]
}

/** Parcours en diagramme de Gantt sur desktop : on voit que les stages ont eu lieu pendant le BTS. Simple liste sur mobile. */
export function Timeline({ entries }: TimelineProps) {
  const { bars, years } = timelineScale(entries, today)

  return (
    <Section id="parcours" title="Parcours" tone="paper">
      <div className="flex flex-col">
        {/* Légende et années restent sous l'en-tête pendant qu'on parcourt la frise. */}
        <div
          aria-hidden="true"
          className={`z-10 flex items-center bg-surface pb-6 md:sticky md:top-20 md:py-3 ${gridClasses}`}
        >
          <div className="flex gap-5">
            {kinds.map((kind) => (
              <span key={kind} className="flex items-center gap-2 text-label-md text-on-surface">
                <span className={`h-3.5 w-3.5 rounded-sm ${kindClasses[kind]}`} />
                {kindLabels[kind]}
              </span>
            ))}
          </div>
          <div className="relative hidden h-6 md:block">
            {years.map(({ year, left }) => (
              <span
                key={year}
                style={{ left: `${left}%` }}
                className="absolute inset-y-0 flex items-center border-l border-outline pl-2 text-label-md text-on-surface-muted tabular-nums"
              >
                {year}
              </span>
            ))}
          </div>
        </div>
        <ol className="flex flex-col">
          {entries.map((entry, index) => {
            const bar = bars[index]
            return bar && <TimelineRow key={entry.id} entry={entry} isLatest={index === 0} bar={bar} years={years} />
          })}
        </ol>
      </div>
    </Section>
  )
}
