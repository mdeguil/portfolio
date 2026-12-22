import { render, screen } from '@testing-library/react'
import type { Project } from '../data/portfolio.ts'
import { ProjectCard } from './ProjectCard.tsx'

const baseProject: Project = {
  id: 'demo',
  title: 'Mon Projet',
  description: 'Une description.',
  tags: ['React', 'TypeScript'],
}

describe('ProjectCard', () => {
  it('affiche le titre, la description et les technologies', () => {
    render(<ProjectCard project={baseProject} />)
    expect(screen.getByRole('heading', { level: 3, name: 'Mon Projet' })).toBeInTheDocument()
    expect(screen.getByText('Une description.')).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
  })

  it('ouvre les liens code et démo dans un nouvel onglet, avec un nom explicite', () => {
    render(
      <ProjectCard
        project={{ ...baseProject, repoUrl: 'https://example.com/code', demoUrl: 'https://example.com' }}
      />,
    )
    const code = screen.getByRole('link', { name: 'Code source de Mon Projet' })
    const demo = screen.getByRole('link', { name: 'Démo de Mon Projet' })
    expect(code).toHaveAttribute('href', 'https://example.com/code')
    expect(demo).toHaveAttribute('href', 'https://example.com')
    for (const link of [code, demo]) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('utilise le libellé « Site » quand le projet le demande', () => {
    render(
      <ProjectCard
        project={{ ...baseProject, demoUrl: 'https://example.com', demoLabel: 'Site' }}
      />,
    )
    expect(screen.getByRole('link', { name: 'Site de Mon Projet' })).toHaveTextContent('Site')
    expect(screen.queryByRole('link', { name: /Démo/ })).not.toBeInTheDocument()
  })

  it("n'affiche aucun lien quand le projet n'en a pas", () => {
    render(<ProjectCard project={baseProject} />)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it("affiche l'image du projet quand elle est fournie", () => {
    render(
      <ProjectCard
        project={{ ...baseProject, image: { src: '/projet.webp', alt: 'Capture de Mon Projet' } }}
      />,
    )
    expect(screen.getByRole('img', { name: 'Capture de Mon Projet' })).toHaveAttribute(
      'src',
      '/projet.webp',
    )
  })

  it('précise le cadre du projet quand il est connu', () => {
    const { rerender } = render(<ProjectCard project={{ ...baseProject, context: 'Projet personnel' }} />)
    expect(screen.getByText('Projet personnel')).toBeInTheDocument()
    rerender(<ProjectCard project={baseProject} />)
    expect(screen.queryByText('Projet personnel')).not.toBeInTheDocument()
  })

  it.each([true, false])("n'affiche la capture qu'une fois (projet mis en avant : %s)", (isLead) => {
    render(<ProjectCard project={{ ...baseProject, image: { src: '/projet.webp', alt: 'Capture' } }} isLead={isLead} />)
    expect(screen.getAllByRole('img')).toHaveLength(1)
  })
})
