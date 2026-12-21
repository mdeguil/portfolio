import { useCallback, useState, type ReactNode } from 'react'
import { useInView } from '../hooks/useInView.ts'
import { StreamText } from './StreamText.tsx'

type SectionProps = {
  id: string
  title: string
  /** Question du visiteur à laquelle la section répond, tapée au-dessus du titre quand la section arrive à l'écran. */
  prompt: string
  children: ReactNode
}

// Le titre sort du flou une fois la question tapée.
const titleClasses = {
  hidden:
    'motion-safe:translate-y-2 motion-safe:opacity-0 motion-safe:blur-sm print:translate-y-0 print:opacity-100 print:blur-none',
  shown: 'translate-y-0 opacity-100 blur-none',
} as const

/** Section de la page, présentée comme la réponse à une demande. */
export function Section({ id, title, prompt, children }: SectionProps) {
  const titleId = `${id}-titre`
  const { ref, isInView } = useInView<HTMLDivElement>()
  const [isPromptTyped, setIsPromptTyped] = useState(false)
  const onPromptTyped = useCallback(() => setIsPromptTyped(true), [])

  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-16 md:scroll-mt-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:gap-12 md:px-8 md:py-20">
        <div ref={ref} className="flex flex-col gap-3 md:gap-4">
          <p className="flex items-baseline gap-2 font-mono text-code-md text-on-surface-muted">
            <span aria-hidden="true" className="text-primary">
              ›
            </span>
            <StreamText text={prompt} unit="char" isActive={isInView} onDone={onPromptTyped} />
          </p>
          <h2
            id={titleId}
            className={`font-mono text-headline-md text-on-surface motion-safe:transition motion-safe:duration-500 motion-safe:ease-out md:text-headline-lg ${titleClasses[isPromptTyped ? 'shown' : 'hidden']}`}
          >
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  )
}
