/** Position et largeur d'une barre, en pourcentages de l'axe. */
export type Bar = { left: number; width: number }

export type PeriodSide = 'inside' | 'after' | 'before'

/** Côté où la période a la place d'être écrite : dans une longue barre, sinon après elle, ou avant elle en fin d'axe. */
export function periodSide({ left, width }: Bar): PeriodSide {
  if (width >= 40) return 'inside'
  return left + width <= 70 ? 'after' : 'before'
}
