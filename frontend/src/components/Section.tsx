import type { ReactNode } from 'react'

type SectionTone = 'surface' | 'tint' | 'brand'
type SectionLayout = 'aside' | 'stacked'

type SectionProps = {
  id: string
  title: string
  tone?: SectionTone
  /** `aside` : titre dans la première colonne. `stacked` : titre au-dessus, le contenu prend toute la largeur. */
  layout?: SectionLayout
  children: ReactNode
}

const toneClasses: Record<SectionTone, string> = {
  surface: '',
  tint: 'tone-tint',
  brand: 'tone-brand',
}

const layoutClasses: Record<SectionLayout, string> = {
  aside: 'lg:grid-cols-[var(--spacing-aside)_1fr] lg:gap-0',
  stacked: '',
}

const titleClasses: Record<SectionLayout, string> = {
  aside: 'lg:sticky lg:top-24',
  stacked: '',
}

/** Section de la page. Par défaut, le titre est dans la première colonne, celle des libellés du planning. */
export function Section({ id, title, tone = 'surface', layout = 'aside', children }: SectionProps) {
  const titleId = `${id}-titre`

  return (
    <section id={id} aria-labelledby={titleId} className={`scroll-mt-16 ${toneClasses[tone]}`}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className={`grid gap-8 py-14 md:py-20 ${layoutClasses[layout]}`}>
          <h2
            id={titleId}
            className={`self-start text-headline-lg font-bold font-stretch-expanded ${titleClasses[layout]}`}
          >
            {title}
          </h2>
          <div className="flex min-w-0 flex-col gap-10 md:gap-12">{children}</div>
        </div>
      </div>
    </section>
  )
}
