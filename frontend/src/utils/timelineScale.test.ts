import { timelineScale } from './timelineScale.ts'

const now = new Date(2026, 11, 22)

describe('timelineScale', () => {
  it('place les périodes en pourcentage, dernier mois inclus', () => {
    const { bars } = timelineScale(
      [
        { start: '2025-01', end: '2025-12' },
        { start: '2025-07', end: '2025-09' },
      ],
      now,
    )
    expect(bars).toEqual([
      { left: 0, width: 100 },
      { left: 50, width: 25 },
    ])
  })

  it('prolonge une période en cours jusqu’au mois actuel', () => {
    const { bars } = timelineScale([{ start: '2026-01', end: '2026-06' }, { start: '2026-07' }], now)
    expect(bars).toEqual([
      { left: 0, width: 50 },
      { left: 50, width: 50 },
    ])
  })

  it('garde une largeur positive pour une période en cours qui commence plus tard', () => {
    const { bars } = timelineScale([{ start: '2026-01', end: '2026-12' }, { start: '2027-09' }], now)
    expect(bars[1]?.width).toBeGreaterThan(0)
  })

  it('repère les changements d’année compris dans l’axe', () => {
    const { years } = timelineScale([{ start: '2024-07', end: '2026-06' }], now)
    expect(years).toEqual([
      { year: 2025, left: 25 },
      { year: 2026, left: 75 },
    ])
  })
})
