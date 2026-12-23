import { render, screen, within } from '@testing-library/react'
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
    shortTitle: 'Poste récent',
    organization: 'Entreprise A',
    location: 'Lyon',
    description: 'Description A.',
  },
  {
    id: 'ancien',
    kind: 'entreprise',
    start: '2023-09',
    end: '2024-06',
    period: '2023 – 2024',
    title: 'Poste ancien',
    shortTitle: 'Poste ancien',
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

  it('distingue les expériences en entreprise des formations, et donne une ancre à chaque étape', () => {
    render(<Timeline entries={entries} />)
    const [recent, old] = screen.getAllByRole('listitem')
    expect(recent).toHaveAttribute('id', 'parcours-recent')
    expect(within(recent as HTMLElement).getByText('Formation')).toBeInTheDocument()
    expect(within(old as HTMLElement).getByText('Entreprise')).toBeInTheDocument()
  })

  it("n'affiche pas de séparateur quand l'organisme ou le lieu manque", () => {
    render(
      <Timeline
        entries={[
          { id: 'sans-lieu', kind: 'formation', start: '2024-01', period: '2024', title: 'Formation', shortTitle: 'Formation', organization: 'École', description: '.' },
          { id: 'sans-rien', kind: 'formation', start: '2023-01', end: '2023-12', period: '2023', title: 'Autre', shortTitle: 'Autre', description: '.' },
        ]}
      />,
    )
    expect(screen.getByText('École')).toBeInTheDocument()
    expect(screen.queryByText(/·/)).not.toBeInTheDocument()
  })
})
