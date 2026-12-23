import { periodSide } from './periodSide.ts'

describe('periodSide', () => {
  it.each([
    ['dans une longue barre', { left: 0, width: 79 }, 'inside'],
    ['après une barre courte', { left: 29, width: 7 }, 'after'],
    ['avant une barre courte en fin d’axe', { left: 86, width: 14 }, 'before'],
  ])('écrit la période %s', (_, bar, side) => {
    expect(periodSide(bar)).toBe(side)
  })
})
