import { render, screen, within } from '@testing-library/react'
import type { Project } from '../data/portfolio.ts'
import { Projects } from './Projects.tsx'

const image = { src: '/projet.webp', alt: '' }
const projects: Project[] = [
  { id: 'a', title: 'Projet A', description: '.', tags: [], image, accent: 'teal' },
  { id: 'b', title: 'Projet B', description: '.', tags: [], image, accent: 'red' },
  { id: 'c', title: 'Projet C', description: '.', tags: [], image, accent: 'green' },
]

describe('Projects', () => {
  it('garde l’ordre des projets et ne met en avant que le premier', () => {
    render(<Projects projects={projects} githubUrl="https://github.com/exemple" />)
    const cards = screen.getAllByRole('article')
    expect(cards.map((card) => within(card).getByRole('heading').textContent)).toEqual(['Projet A', 'Projet B', 'Projet C'])
    // `tone-accent` : texte posé sur la couleur du projet, propre à la carte mise en avant.
    expect(cards.map((card) => card.classList.contains('tone-accent'))).toEqual([true, false, false])
  })

  it('termine la grille par le lien vers GitHub', () => {
    render(<Projects projects={projects} githubUrl="https://github.com/exemple" />)
    const lastItem = screen.getAllByRole('listitem').at(-1)!
    expect(within(lastItem).getByRole('link', { name: /Tous mes projets sur GitHub/ })).toHaveAttribute('href', 'https://github.com/exemple')
  })

  it('affiche un message quand il n’y a aucun projet', () => {
    render(<Projects projects={[]} githubUrl="https://github.com/exemple" />)
    expect(screen.getByText('Projets à venir.')).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('renvoie vers tous les projets sur GitHub', () => {
    render(<Projects projects={[]} githubUrl="https://github.com/exemple" />)
    const link = screen.getByRole('link', { name: 'Tous mes projets sur GitHub' })
    expect(link).toHaveAttribute('href', 'https://github.com/exemple')
    expect(link).toHaveAttribute('target', '_blank')
  })
})
