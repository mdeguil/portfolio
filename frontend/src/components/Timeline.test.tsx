import { render, screen } from '@testing-library/react'
import type { TimelineEntry } from '../data/portfolio.ts'
import { Timeline } from './Timeline.tsx'

const entries: TimelineEntry[] = [
  {
    id: 'recent',
    kind: 'formation',
    start: '2025-09',
    end: '2026-06',
    period: '2025 – 2026',
    title: 'Poste récent',
    organization: 'Entreprise A',
    location: 'Lyon',
    description: 'Description A.',
  },
  {
    id: 'ancien',
    kind: 'stage',
    start: '2023-09',
    end: '2024-06',
    period: '2023 – 2024',
    title: 'Poste ancien',
    organization: 'Entreprise B',
    location: 'Paris',
    description: 'Description B.',
  },
]

describe('Timeline', () => {
  it('affiche les entrées dans l’ordre donné', () => {
    render(<Timeline entries={entries} />)
    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titles).toEqual(['Poste récent', 'Poste ancien'])
    expect(screen.getByText('Entreprise A · Lyon')).toBeInTheDocument()
  })

  it('met en avant la période de la première entrée uniquement', () => {
    render(<Timeline entries={entries} />)
    expect(screen.getByText('2025 – 2026')).toHaveClass('text-primary')
    expect(screen.getByText('2023 – 2024')).not.toHaveClass('text-primary')
  })

  it("n'affiche pas de séparateur quand l'organisme ou le lieu manque", () => {
    render(
      <Timeline
        entries={[
          { id: 'sans-lieu', kind: 'formation', start: '2024-01', period: '2024', title: 'Formation', organization: 'École', description: '.' },
          { id: 'sans-rien', kind: 'formation', start: '2023-01', end: '2023-12', period: '2023', title: 'Autre', description: '.' },
        ]}
      />,
    )
    expect(screen.getByText('École')).toBeInTheDocument()
    expect(screen.queryByText(/·/)).not.toBeInTheDocument()
  })
})
