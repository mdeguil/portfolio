import type { ReactNode } from 'react'
import { Reveal } from './Reveal.tsx'

type SectionProps = {
  id: string
  title: string
  /** Petit libellé au-dessus du titre, qui donne le nom de la section dans l'univers du jeu. */
  kicker: string
  children: ReactNode
}

export function Section({ id, title, kicker, children }: SectionProps) {
  const titleId = `${id}-titre`

  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-20 md:scroll-mt-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:gap-12 md:px-8 md:py-24">
        <Reveal className="flex flex-col gap-3">
          <p className="flex items-center gap-2 font-pixel text-pixel-md text-primary uppercase">
            <span aria-hidden="true" className="h-2 w-2 bg-primary" />
            {kicker}
          </p>
          <h2
            id={titleId}
            className="font-display text-headline-md text-on-surface [text-shadow:4px_4px_0_var(--color-ink)] md:text-headline-lg"
          >
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
