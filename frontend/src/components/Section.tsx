import type { ReactNode } from 'react'
import { Reveal } from './Reveal.tsx'

type SectionProps = {
  id: string
  title: string
  /** Question du visiteur à laquelle la section répond, affichée comme une demande à l'agent au-dessus du titre. */
  prompt: string
  children: ReactNode
}

/** Section de la page, présentée comme la réponse à une demande. */
export function Section({ id, title, prompt, children }: SectionProps) {
  const titleId = `${id}-titre`

  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-16 md:scroll-mt-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:gap-12 md:px-8 md:py-20">
        <Reveal className="flex flex-col gap-3 md:gap-4">
          <p className="flex items-baseline gap-2 font-mono text-code-md text-on-surface-muted">
            <span aria-hidden="true" className="text-primary">
              ›
            </span>
            {prompt}
          </p>
          <h2 id={titleId} className="font-mono text-headline-md text-on-surface md:text-headline-lg">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
