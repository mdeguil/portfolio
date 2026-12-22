import type { Project, TimelineEntry } from '../data/portfolio.ts'
import { careerPlan } from './careerPlan.ts'

const entries: TimelineEntry[] = [
  { id: 'sans-date', kind: 'entreprise', title: 'Alternance sans date', shortTitle: 'Alternance', period: 'En cours', description: '.' },
  { id: 'ecole', kind: 'formation', title: 'École longue', shortTitle: 'École', start: '2026-09', period: 'Depuis 2026', description: '.' },
  { id: 'stage', kind: 'entreprise', title: 'Stage long', shortTitle: 'Stage', start: '2025-05', end: '2025-06', period: 'Mai – juin 2025', description: '.' },
]
const image = { src: '/projet.webp', alt: '' }
const projects: Project[] = [
  { id: 'date', title: 'Projet daté', description: '.', tags: [], image, accent: 'teal', schedule: { start: '2026-08', period: 'Depuis août 2026' } },
  { id: 'sans-date', title: 'Projet sans date', description: '.', tags: [], image, accent: 'teal' },
]

describe('careerPlan', () => {
  it('réunit étapes et projets datés, du plus ancien au plus récent, sans ceux dont la date manque', () => {
    expect(careerPlan(entries, projects)).toEqual([
      { id: 'stage', kind: 'entreprise', label: 'Stage', href: '#parcours-stage', start: '2025-05', end: '2025-06', period: 'Mai – juin 2025' },
      { id: 'date', kind: 'projet', label: 'Projet daté', href: '#projet-date', start: '2026-08', period: 'Depuis août 2026' },
      { id: 'ecole', kind: 'formation', label: 'École', href: '#parcours-ecole', start: '2026-09', end: undefined, period: 'Depuis 2026' },
    ])
  })
})
