import type { Period, Project, TimelineEntry } from '../data/portfolio.ts'
import { projectAnchor, timelineAnchor } from './anchors.ts'

export type PlanKind = TimelineEntry['kind'] | 'projet'

export type PlanRow = Period & {
  id: string
  kind: PlanKind
  label: string
  /** Section où l'étape est détaillée. */
  href: string
}

/** Lignes du planning de l'accueil, de la plus ancienne à la plus récente : le parcours et les projets datés. */
export function careerPlan(entries: TimelineEntry[], projects: Project[]): PlanRow[] {
  const steps = entries.map(({ id, kind, shortTitle, start, end, period }) => ({
    id,
    kind,
    label: shortTitle,
    href: `#${timelineAnchor(id)}`,
    start,
    end,
    period,
  }))
  const datedProjects = projects.flatMap(({ id, title, schedule }) =>
    schedule ? [{ id, kind: 'projet' as const, label: title, href: `#${projectAnchor(id)}`, ...schedule }] : [],
  )
  return [...steps, ...datedProjects].sort((a, b) => a.start.localeCompare(b.start))
}
