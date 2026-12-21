import { useCallback, useEffect, useState } from 'react'
import { canAnimate } from '../utils/motion.ts'

/**
 * Étapes de la session d'agent du haut de page :
 * `prompt` la demande arrive, `reading` l'agent lit le profil étape par étape, `answer` la réponse s'écrit,
 * `done` tout est affiché.
 */
export type AgentPhase = 'prompt' | 'reading' | 'answer' | 'done'

const phaseOrder: Record<AgentPhase, number> = { prompt: 0, reading: 1, answer: 2, done: 3 }

/** Moment (ms après l'arrivée de la demande) où l'agent commence à lire. */
const READING_AT = 600
/** Durée de chaque étape de lecture (ms). */
const STEP_MS = 340

/**
 * Déroule la session au chargement : la demande, puis `stepCount` étapes de lecture, puis la réponse.
 * Sans animation possible (« réduire les animations », tests), tout est affiché d'emblée.
 * `finish` termine la session (appelé quand la réponse est entièrement écrite) ; `replay` la relance depuis
 * le début, et change `run` pour que les éléments animés repartent de zéro (à utiliser comme `key`).
 */
export function useAgentSequence(stepCount: number) {
  const [phase, setPhase] = useState<AgentPhase>(() => (canAnimate() ? 'prompt' : 'done'))
  const [completedSteps, setCompletedSteps] = useState(() => (canAnimate() ? 0 : stepCount))
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (phase !== 'prompt') return
    const timeout = window.setTimeout(() => setPhase('reading'), READING_AT)
    return () => window.clearTimeout(timeout)
  }, [phase, run])

  useEffect(() => {
    if (phase !== 'reading') return
    const timeout = window.setTimeout(() => {
      if (completedSteps + 1 < stepCount) {
        setCompletedSteps(completedSteps + 1)
        return
      }
      setCompletedSteps(stepCount)
      setPhase('answer')
    }, STEP_MS)
    return () => window.clearTimeout(timeout)
  }, [phase, completedSteps, stepCount])

  const finish = useCallback(() => setPhase('done'), [])
  const replay = useCallback(() => {
    setCompletedSteps(0)
    setPhase('prompt')
    setRun((count) => count + 1)
  }, [])
  const hasReached = useCallback((step: AgentPhase) => phaseOrder[phase] >= phaseOrder[step], [phase])

  return { phase, hasReached, completedSteps, run, finish, replay }
}
