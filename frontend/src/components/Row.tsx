import type { ReactNode } from 'react'

type RowProps = {
  /** Première colonne : ce qui permet de repérer la ligne (titre, période…). */
  aside: ReactNode
  children: ReactNode
}

/** Ligne à deux colonnes, partagée par les projets, le parcours et les traits de caractère. */
export function Row({ aside, children }: RowProps) {
  return (
    <div className="grid gap-3 md:grid-cols-[13rem_1fr] md:gap-8">
      <div className="flex flex-col gap-1">{aside}</div>
      <div className="flex min-w-0 flex-col gap-4">{children}</div>
    </div>
  )
}
