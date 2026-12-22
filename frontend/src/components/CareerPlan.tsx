import type { CSSProperties } from 'react'
import { useInView } from '../hooks/useInView.ts'
import type { PlanKind, PlanRow } from '../utils/careerPlan.ts'
import { type Bar, type PeriodSide, periodSide } from '../utils/periodSide.ts'
import { timelineScale } from '../utils/timelineScale.ts'

const now = new Date()

/** Durée du balayage de tout l'axe. */
const SWEEP_MS = 1800

const kindClasses: Record<PlanKind, string> = {
  formation: 'bg-formation',
  entreprise: 'bg-entreprise',
  projet: 'bg-projet',
}

const kindLabels: Record<PlanKind, string> = {
  formation: 'Formation',
  entreprise: 'Entreprise',
  projet: 'Projet',
}

const kinds: PlanKind[] = ['formation', 'entreprise', 'projet']

const gridClasses = 'md:grid md:grid-cols-[var(--spacing-aside)_1fr]'

// Place de la période écrite par rapport à sa barre.
const sideClasses: Record<PeriodSide, string> = {
  inside: 'pl-3 text-ink',
  after: 'bg-surface px-3 text-on-surface-muted',
  before: 'bg-surface px-3 text-on-surface-muted',
}

const sidePosition: Record<PeriodSide, (bar: Bar) => CSSProperties> = {
  inside: ({ left }) => ({ left: `${left}%` }),
  after: ({ left, width }) => ({ left: `${left + width}%` }),
  before: ({ left }) => ({ right: `${100 - left}%` }),
}

type CareerPlanProps = {
  rows: PlanRow[]
}

/**
 * Planning du parcours, à la façon d'un diagramme de Gantt. Un curseur balaie l'axe jusqu'à aujourd'hui
 * et chaque barre se remplit à son passage : l'ordre d'apparition est celui des dates.
 */
export function CareerPlan({ rows }: CareerPlanProps) {
  const { ref, isInView } = useInView<HTMLElement>(0.3)
  const { bars, years, today } = timelineScale(rows, now)

  return (
    <figure
      ref={ref}
      aria-label="Planning de la formation, des expériences en entreprise et du projet principal"
      className={`flex flex-col gap-5 ${isInView ? '[--play:running]' : '[--play:paused]'}`}
    >
      <figcaption className={gridClasses}>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 md:col-start-2">
          {kinds.map((kind) => (
            <li key={kind} className="flex items-center gap-2 text-label-sm text-on-surface-muted">
              <span className={`h-2.5 w-2.5 rounded-xs ${kindClasses[kind]}`} />
              {kindLabels[kind]}
            </li>
          ))}
        </ul>
      </figcaption>

      <div className="relative overflow-x-clip py-7">
        {/* Repères d'année et curseur, derrière les barres. */}
        <div aria-hidden="true" className="absolute inset-y-0 right-0 left-0 md:left-aside">
          {years.map(({ year, left }) => (
            <span
              key={year}
              style={{ left: `${left}%` }}
              className="absolute inset-y-0 border-l border-outline pl-2 text-label-sm text-on-surface-muted"
            >
              {/* Un repère tout au bord n'a pas la place d'être écrit. */}
              {left < 85 && year}
            </span>
          ))}
          <span
            style={{ width: `${today}%`, '--duration': `${(today / 100) * SWEEP_MS}ms` } as CSSProperties}
            className="absolute inset-y-0 left-0 flex items-end justify-end border-r-2 border-on-surface pr-2 text-label-sm text-on-surface motion-safe:animate-sweep print:animate-none"
          >
            <span className="bg-surface pl-2">Aujourd'hui</span>
          </span>
        </div>

        <ol className="relative flex flex-col">
          {rows.map((row, index) => {
            const bar = bars[index]
            if (!bar) return null
            const side = periodSide(bar)
            const timing = {
              '--delay': `${(bar.left / 100) * SWEEP_MS}ms`,
              '--duration': `${(bar.width / 100) * SWEEP_MS}ms`,
            }
            const endDelay = `${((bar.left + bar.width) / 100) * SWEEP_MS}ms`

            return (
              <li key={row.id}>
                <a href={row.href} className={`group flex flex-col gap-1.5 py-2 md:min-h-11 md:items-center md:gap-0 ${gridClasses}`}>
                  <span className="flex justify-between gap-2">
                    <span className="bg-surface pr-2 text-label-md font-semibold underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-150 ease-out group-hover:decoration-current md:text-title-md">
                      {row.label}
                    </span>
                    <span className="mr-2.5 bg-surface pl-2 text-label-sm whitespace-nowrap text-on-surface-muted md:hidden">
                      {row.period}
                    </span>
                  </span>
                  <span className="relative block h-3 md:h-7">
                    <span
                      style={{ left: `${bar.left}%`, width: `${bar.width}%`, ...timing } as CSSProperties}
                      className={`absolute inset-y-0 origin-left motion-safe:animate-bar print:animate-none ${kindClasses[row.kind]} ${row.end ? 'rounded-sm' : 'rounded-l-sm'}`}
                    />
                    <span
                      style={{ ...sidePosition[side](bar), '--delay': endDelay } as CSSProperties}
                      className={`absolute inset-y-0 hidden items-center text-label-sm whitespace-nowrap motion-safe:animate-fade md:flex print:animate-none ${sideClasses[side]}`}
                    >
                      {row.period}
                    </span>
                  </span>
                </a>
              </li>
            )
          })}
        </ol>
      </div>
    </figure>
  )
}
