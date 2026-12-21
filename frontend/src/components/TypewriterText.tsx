import { useEffect, useState } from 'react'
import { useInView } from '../hooks/useInView.ts'

/** Temps d'affichage d'une lettre (ms), comme une boîte de dialogue de jeu. */
const LETTER_MS = 22

type TypewriterTextProps = {
  text: string
  /** Attente avant la première lettre, une fois le texte à l'écran (ms). */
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

/**
 * Texte qui s'écrit lettre par lettre quand il arrive à l'écran, suivi d'un curseur qui clignote.
 * Le texte réel reste lu par les lecteurs d'écran et imprimé ; sa place est réservée, donc rien ne bouge autour.
 * Sans animation possible (« réduire les animations », tests), le texte est affiché directement.
 * Prévu pour un texte fixe : il ne s'écrit qu'une fois, à sa première apparition.
 */
export function TypewriterText({ text, delay = 0 }: TypewriterTextProps) {
  const { ref, isInView } = useInView<HTMLSpanElement>()
  // `null` : texte complet affiché tel quel.
  const [typed, setTyped] = useState<number | null>(() => (canAnimate() ? 0 : null))
  const isTyping = typed !== null

  useEffect(() => {
    if (!isTyping || !isInView) return
    let interval = 0
    const timeout = window.setTimeout(() => {
      const startedAt = performance.now()
      interval = window.setInterval(() => {
        const count = Math.floor((performance.now() - startedAt) / LETTER_MS)
        if (count >= text.length) {
          window.clearInterval(interval)
          setTyped(null)
          return
        }
        setTyped(count)
      }, LETTER_MS)
    }, delay)

    return () => {
      window.clearTimeout(timeout)
      window.clearInterval(interval)
    }
  }, [isTyping, isInView, text, delay])

  const cursor = (
    <span
      aria-hidden="true"
      className="ml-1 inline-block h-[0.9em] w-[0.5em] translate-y-[0.1em] bg-primary print:hidden motion-safe:animate-blink"
    />
  )

  if (typed === null) {
    return (
      <span ref={ref}>
        {text}
        {cursor}
      </span>
    )
  }

  return (
    <span ref={ref} className="inline-grid">
      <span className="sr-only">{text}</span>
      {/* Texte complet invisible : réserve la place exacte (et c'est lui qui s'imprime). */}
      <span aria-hidden="true" className="invisible [grid-area:1/1] print:visible">
        {text}
        {cursor}
      </span>
      <span aria-hidden="true" className="[grid-area:1/1] print:hidden">
        {text.slice(0, typed)}
        {cursor}
      </span>
    </span>
  )
}
