import { useEffect, useState } from 'react'
import { useInView } from '../hooks/useInView.ts'

/** Caractères tirés au hasard avant que chaque lettre se fixe. */
const GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789<>/{}[]=+*#'
/** Temps pour fixer une lettre de plus, de gauche à droite. */
const STEP_MS = 40
/** Fréquence de renouvellement des caractères aléatoires. */
const FRAME_MS = 50

type DecodeTextProps = {
  text: string
  /** Attente avant de commencer, une fois le texte à l'écran (ms). */
  delay?: number
}

function canAnimate() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    typeof IntersectionObserver !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/** Remplace par des caractères aléatoires tout ce qui suit les `revealed` premières lettres (espaces gardés). */
function scramble(text: string, revealed: number) {
  return Array.from(text.slice(revealed), (char) =>
    char === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
  ).join('')
}

/**
 * Texte qui se décode lettre par lettre quand il arrive à l'écran, façon terminal.
 * Le texte réel reste lu par les lecteurs d'écran et imprimé ; sa place est réservée, donc rien ne bouge autour.
 * Sans animation possible (« réduire les animations », tests), le texte est affiché directement.
 * Prévu pour un texte fixe : il ne se décode qu'une fois, à sa première apparition.
 */
export function DecodeText({ text, delay = 0 }: DecodeTextProps) {
  const { ref, isInView } = useInView<HTMLSpanElement>()
  // `null` : texte final affiché tel quel.
  const [progress, setProgress] = useState<{ revealed: number; noise: string } | null>(() =>
    canAnimate() ? { revealed: 0, noise: scramble(text, 0) } : null,
  )
  const isAnimating = progress !== null

  useEffect(() => {
    if (!isAnimating || !isInView) return
    let interval = 0
    const timeout = window.setTimeout(() => {
      const startedAt = performance.now()
      interval = window.setInterval(() => {
        const revealed = Math.floor((performance.now() - startedAt) / STEP_MS)
        if (revealed >= text.length) {
          window.clearInterval(interval)
          setProgress(null)
          return
        }
        setProgress({ revealed, noise: scramble(text, revealed) })
      }, FRAME_MS)
    }, delay)

    return () => {
      window.clearTimeout(timeout)
      window.clearInterval(interval)
    }
  }, [isAnimating, isInView, text, delay])

  if (!progress) return <span ref={ref}>{text}</span>

  return (
    <span ref={ref} className="inline-grid">
      <span className="sr-only">{text}</span>
      {/* Texte final invisible : réserve la place exacte (et c'est lui qui s'imprime). */}
      <span aria-hidden="true" className="invisible [grid-area:1/1] print:visible">
        {text}
      </span>
      {/* Largeur forcée à celle du texte final, sur une ligne : les caractères aléatoires, plus larges ou plus étroits,
          ne changent ni la largeur ni la hauteur. Prévu pour des textes courts (titres). */}
      <span
        aria-hidden="true"
        className="w-0 min-w-full overflow-x-clip whitespace-nowrap [grid-area:1/1] print:hidden"
      >
        {text.slice(0, progress.revealed)}
        <span className="opacity-50">{progress.noise}</span>
      </span>
    </span>
  )
}
