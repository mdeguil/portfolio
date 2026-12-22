import type { CSSProperties } from 'react'
import { useInView } from '../hooks/useInView.ts'

/** Écart entre deux lettres voisines de la vague. */
const LETTER_DELAY_MS = 45

type WaveTextProps = {
  text: string
  /** Un mot par ligne. */
  stacked?: boolean
}

/**
 * Titre dont les lettres passent, l'une après l'autre, d'un tracé fin à un tracé épais au pinceau
 * quand il arrive à l'écran, puis s'affinent sous la souris.
 * Le texte réel est lu d'un bloc par les lecteurs d'écran ; les lettres découpées leur sont masquées.
 */
export function WaveText({ text, stacked = false }: WaveTextProps) {
  const { ref, isInView } = useInView<HTMLSpanElement>()
  const words = text.split(' ')

  return (
    <span ref={ref} className={isInView ? '[--play:running]' : '[--play:paused]'}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => {
          // Rang de la première lettre du mot dans tout le texte : la vague continue d'un mot à l'autre.
          const offset = words.slice(0, wordIndex).join('').length
          return (
            <span key={`${word}-${offset}`}>
              <span className={`whitespace-nowrap ${stacked ? 'block' : 'inline-block'}`}>
                {Array.from(word, (letter, index) => (
                  <span
                    // Texte fixe : le rang identifie la lettre.
                    key={index}
                    style={{ '--delay': `${(offset + index) * LETTER_DELAY_MS}ms` } as CSSProperties}
                    className="font-black font-casual motion-safe:animate-letter motion-safe:transition-[font-weight,font-variation-settings] motion-safe:duration-900 motion-safe:ease-out motion-safe:hover:font-light motion-safe:hover:font-linear motion-safe:hover:duration-75 print:animate-none"
                  >
                    {letter}
                  </span>
                ))}
              </span>
              {!stacked && wordIndex < words.length - 1 && ' '}
            </span>
          )
        })}
      </span>
    </span>
  )
}
