import { useEffect, useState } from 'react'
import { type AgentStep, agentStations } from '../data/portfolio.ts'
import { useInView } from '../hooks/useInView.ts'
import { Button } from './Button.tsx'

/** Temps de lecture d'une étape. */
const STEP_MS = 2200

const tokenPositionClasses: Record<AgentStep['station'], string> = {
  Code: 'translate-x-0',
  Tests: 'translate-x-full',
  Relecture: 'translate-x-[200%]',
  Commit: 'translate-x-[300%]',
}

const tokenOutcomeClasses: Record<AgentStep['outcome'], string> = {
  ok: 'bg-primary',
  alert: 'bg-skin',
}

const stepClasses = {
  past: 'border-outline-strong text-on-surface-muted',
  current: 'border-primary font-bold',
  next: 'border-outline text-on-surface-muted',
} as const

type AgentRelayProps = {
  steps: AgentStep[]
}

/**
 * Rejoue un changement de code qui passe d'un agent à l'autre, retours en arrière compris.
 * Tout le texte est lisible dès le départ : l'animation ne fait que montrer où en est le travail.
 */
export function AgentRelay({ steps }: AgentRelayProps) {
  const { ref, isInView } = useInView<HTMLDivElement>(0.4)
  const lastIndex = steps.length - 1
  // Avec « réduire les animations », on montre directement le résultat.
  const [isStill] = useState(() => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches))
  const [index, setIndex] = useState(isStill ? lastIndex : 0)
  const current = steps[index]
  const isDone = index >= lastIndex

  useEffect(() => {
    if (!isInView || isDone) return
    const timeout = window.setTimeout(() => setIndex(index + 1), STEP_MS)
    return () => window.clearTimeout(timeout)
  }, [isInView, isDone, index])

  if (!current) return null

  return (
    <div ref={ref} className="tone-paper flex flex-1 flex-col justify-between gap-6 rounded-lg p-4 md:p-6">
      <div aria-hidden="true" className="relative">
        <div className="absolute inset-x-[12.5%] top-3.5 h-1 rounded-full bg-outline" />
        <div
          className={`absolute top-0 left-0 flex w-1/4 justify-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-in-out ${tokenPositionClasses[current.station]}`}
        >
          <span
            className={`h-8 w-8 rounded-full border-4 border-surface transition-colors duration-300 ${tokenOutcomeClasses[current.outcome]}`}
          />
        </div>
        <ul className="grid grid-cols-4 pt-10 text-center text-label-sm md:text-label-md">
          {agentStations.map((station) => (
            <li key={station} className={station === current.station ? 'font-black' : 'text-on-surface-muted'}>
              {station}
            </li>
          ))}
        </ul>
      </div>

      <ol className="flex flex-col gap-3">
        {steps.map((step, stepIndex) => (
          <li
            // Déroulé fixe : une même étape peut revenir deux fois.
            key={stepIndex}
            className={`border-l-4 pl-3 text-label-md text-pretty transition-colors duration-300 ${stepClasses[stepIndex === index ? 'current' : stepIndex < index ? 'past' : 'next']}`}
          >
            <span className="block font-bold">{step.station}</span>
            {step.text}
          </li>
        ))}
      </ol>

      {!isStill && (
        <div>
          <Button variant="secondary" onClick={() => setIndex(0)}>
            Rejouer l'échange
          </Button>
        </div>
      )}
    </div>
  )
}
