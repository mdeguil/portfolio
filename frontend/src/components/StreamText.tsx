import { useEffect, useRef, useState } from 'react'
import { canAnimate } from '../utils/motion.ts'

/** `word` : réponse d'agent qui arrive en streaming ; `char` : question tapée au clavier. */
export type StreamUnit = 'word' | 'char'

/** Temps par défaut entre deux morceaux (ms). */
const defaultIntervals: Record<StreamUnit, number> = { word: 45, char: 32 }

type StreamTextProps = {
  text: string
  /** Le texte commence à s'écrire quand `isActive` passe à `true` ; sans animation possible, il est complet d'emblée. */
  isActive: boolean
  /** Écriture mot par mot (par défaut) ou lettre par lettre. */
  unit?: StreamUnit
  /** Temps entre deux morceaux (ms), pour accélérer un long texte. */
  interval?: number
  /** Appelé une fois le texte complet affiché (tout de suite sans animation). */
  onDone?: () => void
}

/** Découpe en mots (en gardant les espaces) ou en lettres, pour que le texte partiel se recolle à l'identique. */
function splitText(text: string, unit: StreamUnit) {
  return unit === 'word' ? (text.match(/\S+\s*/g) ?? []) : Array.from(text)
}

/**
 * Texte qui s'écrit mot par mot (ou lettre par lettre), suivi d'un curseur qui clignote pendant l'écriture.
 * Le texte réel reste lu par les lecteurs d'écran et imprimé ; sa place est réservée, donc rien ne bouge autour.
 * Sans animation possible (« réduire les animations », tests), le texte est affiché directement.
 */
export function StreamText({ text, isActive, unit = 'word', interval, onDone }: StreamTextProps) {
  // `null` : texte complet affiché tel quel.
  const [shownParts, setShownParts] = useState<number | null>(() => (canAnimate() ? 0 : null))
  const isStreaming = shownParts !== null
  const parts = splitText(text, unit)
  const stepMs = interval ?? defaultIntervals[unit]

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
    const total = splitText(text, unit).length
    const startedAt = performance.now()
    const timer = window.setInterval(() => {
      const count = Math.floor((performance.now() - startedAt) / stepMs) + 1
      if (count >= total) {
        window.clearInterval(timer)
        setShownParts(null)
        return
      }
      setShownParts(count)
    }, stepMs)
    return () => window.clearInterval(timer)
  }, [isStreaming, isActive, text, unit, stepMs])

  if (shownParts === null) return <span>{text}</span>

  return (
    <span className="inline-grid">
      <span className="sr-only">{text}</span>
      {/* Texte complet invisible : réserve la place exacte (et c'est lui qui s'imprime). */}
      <span aria-hidden="true" className="invisible [grid-area:1/1] print:visible">
        {text}
      </span>
      <span aria-hidden="true" className="[grid-area:1/1] print:hidden">
        {parts.slice(0, shownParts).join('')}
        {isActive && (
          <span className="ml-0.5 inline-block h-[1.1em] w-[0.45em] translate-y-[0.2em] rounded-[1px] bg-primary motion-safe:animate-caret" />
        )}
      </span>
    </span>
  )
}
