import { Fragment } from 'react'
import { staggerStyle } from '../utils/motion.ts'

type LetterRevealProps = {
  text: string
  /** Les lettres sortent du flou l'une après l'autre quand `isActive` passe à `true`. */
  isActive: boolean
}

const letterClasses = {
  hidden: 'motion-safe:opacity-0 print:opacity-100',
  active: 'motion-safe:animate-letter-in motion-safe:[animation-delay:calc(var(--i)*28ms)] print:animate-none',
} as const

/**
 * Texte dont les lettres apparaissent une à une (le nom du haut de page).
 * Le texte entier reste lu d'un bloc par les lecteurs d'écran ; les mots ne se coupent pas en fin de ligne.
 */
export function LetterReveal({ text, isActive }: LetterRevealProps) {
  const words = text.split(' ')
  const letterState = isActive ? 'active' : 'hidden'
  // Rang de chaque mot dans le texte, pour que le décalage des lettres continue d'un mot à l'autre.
  const wordStarts = words.map((_, index) => words.slice(0, index).join('').length)

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <Fragment key={wordIndex}>
            {wordIndex > 0 && ' '}
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((letter, letterIndex) => (
                <span
                  key={letterIndex}
                  style={staggerStyle((wordStarts[wordIndex] ?? 0) + letterIndex)}
                  className={`inline-block ${letterClasses[letterState]}`}
                >
                  {letter}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  )
}
