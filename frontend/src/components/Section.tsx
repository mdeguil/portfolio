import type { ReactNode } from 'react'

type SectionTone = 'surface' | 'ink'

type SectionProps = {
  id: string
  title: string
  tone?: SectionTone
  children: ReactNode
}

const toneClasses: Record<SectionTone, string> = {
  surface: '',
  ink: 'tone-ink',
}

/** Section de la page : titre dans la première colonne, celle des libellés du planning, et contenu à droite. */
export function Section({ id, title, tone = 'surface', children }: SectionProps) {
  const titleId = `${id}-titre`

  return (
    <section id={id} aria-labelledby={titleId} className={`scroll-mt-16 ${toneClasses[tone]}`}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div
          className={`grid gap-8 py-14 md:py-20 lg:grid-cols-[var(--spacing-aside)_1fr] lg:gap-0 ${tone === 'surface' ? 'border-t border-outline' : ''}`}
        >
          <h2
            id={titleId}
            className="self-start text-headline-lg font-bold font-stretch-expanded lg:sticky lg:top-24"
          >
            {title}
          </h2>
          <div className="flex min-w-0 flex-col gap-10 md:gap-12">{children}</div>
        </div>
      </div>
    </section>
  )
}
