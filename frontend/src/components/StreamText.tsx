import { useEffect, useRef, useState } from 'react'
import { canAnimate } from '../utils/motion.ts'

/** Temps entre deux mots (ms), comme une réponse d'agent qui arrive en streaming. */
const WORD_MS = 45

type StreamTextProps = {
  text: string
  /** Le texte commence à s'écrire quand `isActive` passe à `true` ; sans animation possible, il est complet d'emblée. */
  isActive: boolean
  /** Appelé une fois le texte complet affiché (tout de suite sans animation). */
  onDone?: () => void
}

/** Découpe en mots en gardant les espaces, pour que le texte partiel se recolle à l'identique. */
function splitWords(text: string) {
  return text.match(/\S+\s*/g) ?? []
}

/**
 * Texte qui s'écrit mot par mot, suivi d'un curseur qui clignote pendant l'écriture.
 * Le texte réel reste lu par les lecteurs d'écran et imprimé ; sa place est réservée, donc rien ne bouge autour.
 * Sans animation possible (« réduire les animations », tests), le texte est affiché directement.
 */
export function StreamText({ text, isActive, onDone }: StreamTextProps) {
  // `null` : texte complet affiché tel quel.
  const [shownWords, setShownWords] = useState<number | null>(() => (canAnimate() ? 0 : null))
  const isStreaming = shownWords !== null
  const words = splitWords(text)

  // Dernier `onDone` reçu, appelé une seule fois, quand le texte devient complet.
  const onDoneRef = useRef(onDone)
  useEffect(() => {
    onDoneRef.current = onDone
  })
  useEffect(() => {
    if (!isStreaming) onDoneRef.current?.()
  }, [isStreaming])

  useEffect(() => {
    if (!isStreaming || !isActive) return
    const total = splitWords(text).length
    const startedAt = performance.now()
    const interval = window.setInterval(() => {
      const count = Math.floor((performance.now() - startedAt) / WORD_MS) + 1
      if (count >= total) {
        window.clearInterval(interval)
        setShownWords(null)
        return
      }
      setShownWords(count)
    }, WORD_MS)
    return () => window.clearInterval(interval)
  }, [isStreaming, isActive, text])

  if (shownWords === null) return <span>{text}</span>

  return (
    <span className="inline-grid">
      <span className="sr-only">{text}</span>
      {/* Texte complet invisible : réserve la place exacte (et c'est lui qui s'imprime). */}
      <span aria-hidden="true" className="invisible [grid-area:1/1] print:visible">
        {text}
      </span>
      <span aria-hidden="true" className="[grid-area:1/1] print:hidden">
        {words.slice(0, shownWords).join('')}
        {isActive && (
          <span className="ml-0.5 inline-block h-[1.1em] w-[0.45em] translate-y-[0.2em] rounded-[1px] bg-primary motion-safe:animate-caret" />
        )}
      </span>
    </span>
  )
}
