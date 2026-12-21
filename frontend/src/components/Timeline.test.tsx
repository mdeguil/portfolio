import { render, screen } from '@testing-library/react'
import type { TimelineEntry } from '../data/portfolio.ts'
import { Timeline } from './Timeline.tsx'

const entries: TimelineEntry[] = [
  {
    id: 'recent',
    period: '2025 – 2026',
    title: 'Poste récent',
    organization: 'Entreprise A',
    location: 'Lyon',
    description: 'Description A.',
  },
  {
    id: 'ancien',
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

  it('numérote les niveaux depuis la plus ancienne entrée et marque la plus récente comme actuelle', () => {
    render(<Timeline entries={entries} />)
    const levels = screen.getAllByText(/^Niveau \d/).map((label) => label.textContent)
    expect(levels).toEqual(['Niveau 2Actuel', 'Niveau 1'])
    expect(screen.getAllByText('Actuel')).toHaveLength(1)
  })

  it("n'affiche pas de séparateur quand l'organisme ou le lieu manque", () => {
    render(
      <Timeline
        entries={[
          { id: 'sans-lieu', period: '2024', title: 'Formation', organization: 'École', description: '.' },
          { id: 'sans-rien', period: '2023', title: 'Autre', description: '.' },
        ]}
      />,
    )
    expect(screen.getByText('École')).toBeInTheDocument()
    expect(screen.queryByText(/·/)).not.toBeInTheDocument()
  })
})
