import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView.ts'

export type RevealDelay = 0 | 1 | 2

type RevealProps = {
  children: ReactNode
  /** Décalage pour faire apparaître des éléments voisins l'un après l'autre. */
  delay?: RevealDelay
  className?: string
}

const stateClasses = {
  // À l'impression, tout reste visible même sans avoir fait défiler la page.
  hidden: 'motion-safe:translate-y-4 motion-safe:opacity-0 print:translate-y-0 print:opacity-100',
  visible: 'translate-y-0 opacity-100',
} as const

const delayClasses: Record<RevealDelay, string> = {
  0: '',
  1: 'motion-safe:delay-100',
  2: 'motion-safe:delay-200',
}

/** Fait apparaître son contenu quand il arrive à l'écran, par paliers comme un sprite. */
export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`motion-safe:transition motion-safe:duration-500 motion-safe:ease-[steps(4,end)] print:transition-none ${stateClasses[isInView ? 'visible' : 'hidden']} ${delayClasses[delay]} ${className}`}
    >
      {children}
    </div>
  )
}
