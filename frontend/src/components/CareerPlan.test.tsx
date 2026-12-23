import { act, render, screen, within } from '@testing-library/react'
import { MockIntersectionObserver } from '../test/intersectionObserverMock.ts'
import type { PlanRow } from '../utils/careerPlan.ts'
import { CareerPlan } from './CareerPlan.tsx'

const rows: PlanRow[] = [
  { id: 'bts', kind: 'formation', label: 'BTS', href: '#parcours-bts', start: '2024-09', end: '2026-06', period: '2024 – 2026' },
  { id: 'mura', kind: 'projet', label: 'Mura', href: '#projet-mura', start: '2026-08', period: 'Depuis août 2026' },
]

describe('CareerPlan', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('renvoie chaque ligne vers son détail, période comprise', () => {
    render(<CareerPlan rows={rows} />)
    const links = screen.getAllByRole('link')
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['#parcours-bts', '#projet-mura'])
    expect(within(links[1] as HTMLElement).getAllByText('Depuis août 2026')).not.toHaveLength(0)
  })

  it('explique les couleurs par une légende', () => {
    render(<CareerPlan rows={rows} />)
    const legend = within(screen.getByRole('figure')).getAllByRole('list')[0] as HTMLElement
    expect(within(legend).getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Formation', 'Entreprise', 'Projet'])
  })

  it('attend d’être à l’écran pour se remplir', () => {
    MockIntersectionObserver.install()
    render(<CareerPlan rows={rows} />)
    const figure = screen.getByRole('figure')
    expect(figure).toHaveClass('[--play:paused]')
    act(() => MockIntersectionObserver.triggerAll(figure, true))
    expect(figure).toHaveClass('[--play:running]')
  })
})
