import { render, screen, within } from '@testing-library/react'
import { App } from './App.tsx'
import { profile, projects } from './data/portfolio.ts'

describe('App', () => {
  it('affiche le nom en titre principal', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument()
  })

  it('affiche toutes les sections, chacune avec son ancre', () => {
    render(<App />)
    const sections = [
      ['projets', 'Projets'],
      ['methode', 'Méthode'],
      ['competences', 'Compétences'],
      ['parcours', 'Parcours'],
      ['a-propos', 'À propos'],
      ['contact', 'Contact'],
    ]
    for (const [id, title] of sections) {
      const section = screen.getByRole('region', { name: title })
      expect(section).toHaveAttribute('id', id)
    }
  })

  it('affiche une carte par projet', () => {
    render(<App />)
    const projectsSection = screen.getByRole('region', { name: 'Projets' })
    expect(within(projectsSection).getAllByRole('article')).toHaveLength(projects.length)
  })

  it('ne contient aucun lien interne cassé', () => {
    const { container } = render(<App />)
    const targets = [...container.querySelectorAll('a[href^="#"]')].map((link) => link.getAttribute('href') ?? '')
    const missing = targets.filter((href) => href !== '#' && !document.getElementById(href.slice(1)))
    expect(targets.length).toBeGreaterThan(10)
    expect(missing).toEqual([])
  })

  it("propose un lien mailto vers l'adresse e-mail", () => {
    render(<App />)
    expect(screen.getByRole('link', { name: profile.email })).toHaveAttribute(
      'href',
      `mailto:${profile.email}`,
    )
  })
})
