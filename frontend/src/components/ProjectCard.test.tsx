import { render, screen } from '@testing-library/react'
import type { Project } from '../data/portfolio.ts'
import { LeadProject } from './LeadProject.tsx'
import { ProjectCard } from './ProjectCard.tsx'

const project: Project = {
  id: 'demo',
  title: 'Mon Projet',
  context: 'Projet personnel',
  description: 'Une description.',
  tags: ['React', 'TypeScript'],
  image: { src: '/projet.webp', alt: 'Capture de Mon Projet' },
  accent: 'teal',
}

describe.each([
  ['ProjectCard', ProjectCard],
  ['LeadProject', LeadProject],
])('%s', (_, Card) => {
  it('affiche la capture, le titre, le cadre, la description et les technologies', () => {
    render(<Card project={project} />)
    expect(screen.getByRole('img', { name: 'Capture de Mon Projet' })).toHaveAttribute('src', '/projet.webp')
    expect(screen.getByRole('heading', { level: 3, name: 'Mon Projet' })).toBeInTheDocument()
    expect(screen.getByText('Projet personnel')).toBeInTheDocument()
    expect(screen.getByText('Une description.')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['React', 'TypeScript'])
  })

  it("n'affiche pas de cadre quand il n'est pas connu", () => {
    const { container } = render(<Card project={{ ...project, context: undefined }} />)
    expect(screen.queryByText('Projet personnel')).not.toBeInTheDocument()
    expect(container.querySelectorAll('p')).toHaveLength(1)
  })
})
