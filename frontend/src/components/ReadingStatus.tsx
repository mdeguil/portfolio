import { useCountUp } from '../hooks/useCountUp.ts'
import { CheckIcon } from './icons/CheckIcon.tsx'
import { SpinnerIcon } from './icons/SpinnerIcon.tsx'

/** Chiffres réels du portfolio, annoncés par l'agent après la lecture du profil. */
export type ProfileStats = {
  projects: number
  skills: number
  steps: number
}

type ReadingStatusProps = {
  /** Libellés des étapes de lecture, dans l'ordre. */
  steps: string[]
  completedSteps: number
  isDone: boolean
  stats: ProfileStats
}

function pluralize(count: number, singular: string, plural: string) {
  return `${count} ${count > 1 ? plural : singular}`
}

/**
 * Ligne d'état de l'agent pendant la lecture du profil : l'étape en cours et sa progression,
 * puis le résumé, dont les chiffres comptent jusqu'aux vraies valeurs.
 */
export function ReadingStatus({ steps, completedSteps, isDone, stats }: ReadingStatusProps) {
  const projects = useCountUp(stats.projects, isDone)
  const skills = useCountUp(stats.skills, isDone)
  const entries = useCountUp(stats.steps, isDone)

  if (isDone) {
    return (
      <>
        <CheckIcon className="mt-px h-4 w-4 shrink-0 text-success motion-safe:animate-pop-in" />
        <span className="tabular-nums">
          {`Profil lu · ${pluralize(projects, 'projet', 'projets')} · ${pluralize(skills, 'compétence', 'compétences')} · ${pluralize(entries, 'étape', 'étapes')}`}
        </span>
      </>
    )
  }

  const currentIndex = Math.min(completedSteps, steps.length - 1)
  return (
    <>
      <SpinnerIcon className="mt-px h-4 w-4 shrink-0 text-primary motion-safe:animate-spin" />
      <span className="motion-safe:animate-shimmer motion-safe:text-shimmer">{steps[currentIndex]}</span>
      <span aria-hidden="true" className="text-on-surface-muted tabular-nums">
        {currentIndex + 1}/{steps.length}
      </span>
    </>
  )
}
