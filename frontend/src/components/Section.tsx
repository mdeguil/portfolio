import type { ReactNode } from 'react'
import { DecodeText } from './DecodeText.tsx'
import { Reveal } from './Reveal.tsx'

type SectionSpacing = 'default' | 'spacious' | 'contact'

type SectionProps = {
  id: string
  title: string
  spacing?: SectionSpacing
  children: ReactNode
}

// Espacements repris des maquettes, qui varient selon la section.
const spacingClasses: Record<SectionSpacing, string> = {
  default: 'gap-6 py-14 md:gap-10 md:py-20',
  spacious: 'gap-8 py-14 md:gap-10 md:py-20',
  contact: 'gap-5 py-14 md:gap-6 md:py-24',
}

export function Section({ id, title, spacing = 'default', children }: SectionProps) {
  const titleId = `${id}-titre`

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="scroll-mt-16 border-t border-outline md:scroll-mt-20"
    >
      <Reveal>
        <div
          className={`mx-auto flex max-w-6xl flex-col px-5 md:px-8 ${spacingClasses[spacing]}`}
        >
          <h2 id={titleId} className="text-headline-md text-on-surface md:text-headline-lg">
            <DecodeText text={title} delay={150} />
          </h2>
          {children}
        </div>
      </Reveal>
    </section>
  )
}
