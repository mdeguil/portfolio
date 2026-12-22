type Period = {
  /** Premier mois, au format `AAAA-MM`. */
  start: string
  /** Dernier mois inclus, au format `AAAA-MM`. Absent si la période est en cours. */
  end?: string
}

/** Nombre de mois écoulés depuis l'an 0 : une unité par mois, facile à soustraire. */
function toMonths(value: string) {
  const [year = 0, month = 1] = value.split('-').map(Number)
  return year * 12 + month - 1
}

/**
 * Place des périodes sur un axe commun, du premier mois de la plus ancienne au mois actuel, ou au-delà
 * si une fin est prévue plus tard. Toutes les valeurs sont des pourcentages de l'axe.
 */
export function timelineScale(periods: Period[], now: Date) {
  const currentMonth = now.getFullYear() * 12 + now.getMonth()
  const bounds = periods.map((period) => {
    const from = toMonths(period.start)
    // Au moins un mois de large, même si une période « en cours » n'a pas encore commencé.
    const to = Math.max(from, period.end ? toMonths(period.end) : currentMonth) + 1
    return { from, to }
  })
  const axisStart = Math.min(...bounds.map((bound) => bound.from))
  const axisEnd = Math.max(currentMonth + 1, ...bounds.map((bound) => bound.to))
  const toPercent = (months: number) => ((months - axisStart) / (axisEnd - axisStart)) * 100

  const years: { year: number; left: number }[] = []
  for (let year = Math.ceil(axisStart / 12); year * 12 < axisEnd; year++) {
    years.push({ year, left: toPercent(year * 12) })
  }

  return {
    bars: bounds.map(({ from, to }) => ({ left: toPercent(from), width: toPercent(to) - toPercent(from) })),
    /** Débuts d'année civile compris dans l'axe. */
    years,
    /** Fin du mois actuel. */
    today: toPercent(currentMonth + 1),
  }
}
