import type { ReactNode } from 'react'
import { WaveText } from './WaveText.tsx'

type SectionTone = 'surface' | 'shirt' | 'skin' | 'paper' | 'iris'

type SectionProps = {
  id: string
  title: string
  tone?: SectionTone
  /** Élément posé au bas de la section, au bord de la suivante. */
  footer?: ReactNode
  children: ReactNode
}

const toneClasses: Record<SectionTone, string> = {
  surface: 'bg-surface',
  shirt: 'tone-shirt',
  skin: 'tone-skin',
  paper: 'tone-paper',
  iris: 'tone-iris',
}

export function Section({ id, title, tone = 'surface', footer, children }: SectionProps) {
  const titleId = `${id}-titre`

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`relative scroll-mt-16 md:scroll-mt-20 ${toneClasses[tone]}`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 md:gap-12 md:px-8 md:py-24">
        <h2 id={titleId} className="text-headline-xl text-on-surface">
          <WaveText text={title} />
        </h2>
        {children}
      </div>
      {footer}
    </section>
  )
}
