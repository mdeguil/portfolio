import { useCallback, useEffect, useState } from 'react'
import { canAnimate } from '../utils/motion.ts'

/**
 * Étapes de la session d'agent du haut de page :
 * `prompt` la demande seule, `reading` l'agent lit le profil, `answer` la réponse s'écrit, `done` tout est affiché.
 */
export type AgentPhase = 'prompt' | 'reading' | 'answer' | 'done'

const phaseOrder: Record<AgentPhase, number> = { prompt: 0, reading: 1, answer: 2, done: 3 }

/** Moments (ms après l'affichage) où l'agent commence à lire, puis à répondre. */
const READING_AT = 400
const ANSWER_AT = 1200

/**
 * Déroule la session au chargement. Sans animation possible (« réduire les animations », tests),
 * tout est affiché d'emblée. `finish` termine la session (appelé quand la réponse est entièrement écrite).
 */
export function useAgentSequence() {
  const [phase, setPhase] = useState<AgentPhase>(() => (canAnimate() ? 'prompt' : 'done'))

  useEffect(() => {
    if (!canAnimate()) return
    const reading = window.setTimeout(() => setPhase('reading'), READING_AT)
    const answer = window.setTimeout(() => setPhase('answer'), ANSWER_AT)
    return () => {
      window.clearTimeout(reading)
      window.clearTimeout(answer)
    }
  }, [])

  const finish = useCallback(() => setPhase('done'), [])
  const hasReached = useCallback((step: AgentPhase) => phaseOrder[phase] >= phaseOrder[step], [phase])

  return { phase, hasReached, finish }
}
