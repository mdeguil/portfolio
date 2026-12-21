import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView.ts'

export type RevealDelay = 0 | 1 | 2

/** Direction d'arrivée : du bas (par défaut) ou de la gauche (étapes du parcours). */
export type RevealFrom = 'below' | 'left'

type RevealProps = {
  children: ReactNode
  /** Décalage pour faire apparaître des éléments voisins l'un après l'autre. */
  delay?: RevealDelay
  from?: RevealFrom
  className?: string
}

// À l'impression, tout reste visible même sans avoir fait défiler la page.
const hiddenClasses: Record<RevealFrom, string> = {
  below: 'motion-safe:translate-y-3 motion-safe:opacity-0 print:translate-y-0 print:opacity-100',
  left: 'motion-safe:-translate-x-4 motion-safe:opacity-0 print:translate-x-0 print:opacity-100',
}

const visibleClasses = 'translate-x-0 translate-y-0 opacity-100'

const delayClasses: Record<RevealDelay, string> = {
  0: '',
  1: 'motion-safe:delay-100',
  2: 'motion-safe:delay-200',
}

/** Fait apparaître son contenu en fondu quand il arrive à l'écran. */
export function Reveal({ children, delay = 0, from = 'below', className = '' }: RevealProps) {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`motion-safe:transition motion-safe:duration-500 motion-safe:ease-out print:transition-none ${isInView ? visibleClasses : hiddenClasses[from]} ${delayClasses[delay]} ${className}`}
    >
      {children}
    </div>
  )
}
