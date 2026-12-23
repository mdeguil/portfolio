import { render, screen } from '@testing-library/react'
import type { Project } from '../data/portfolio.ts'
import { ProjectLinks } from './ProjectLinks.tsx'

const baseProject: Project = {
  id: 'demo',
  title: 'Mon Projet',
  description: 'Une description.',
  tags: [],
  image: { src: '/projet.webp', alt: 'Capture' },
  accent: 'teal',
}

describe('ProjectLinks', () => {
  it('ouvre les liens code et démo dans un nouvel onglet, avec un nom explicite', () => {
    render(
      <ProjectLinks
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
      <ProjectLinks
        project={{ ...baseProject, demoUrl: 'https://example.com', demoLabel: 'Site' }}
      />,
    )
    expect(screen.getByRole('link', { name: 'Site de Mon Projet' })).toHaveTextContent('Site')
    expect(screen.queryByRole('link', { name: /Démo/ })).not.toBeInTheDocument()
  })

  it("n'affiche aucun lien quand le projet n'en a pas", () => {
    render(<ProjectLinks project={baseProject} />)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
