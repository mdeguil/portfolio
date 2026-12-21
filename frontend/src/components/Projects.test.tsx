import { render, screen, within } from '@testing-library/react'
import type { Project } from '../data/portfolio.ts'
import { Projects } from './Projects.tsx'

const project = (id: string): Project => ({ id, title: `Projet ${id}`, description: '.', tags: [] })

describe('Projects', () => {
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

  it('présente le premier projet comme la quête principale et les autres comme des quêtes annexes', () => {
    render(<Projects projects={[project('a'), project('b'), project('c')]} githubUrl="https://github.com/exemple" />)
    const [first, ...others] = screen.getAllByRole('article')
    expect(within(first!).getByText('Quête principale')).toBeInTheDocument()
    expect(within(first!).getByRole('heading', { name: 'Projet a' })).toBeInTheDocument()
    for (const card of others) expect(within(card).getByText('Quête annexe')).toBeInTheDocument()
  })

  it('passe en pleine largeur la dernière quête annexe quand elle est seule sur sa ligne', () => {
    const { rerender } = render(
      <Projects projects={[project('a'), project('b'), project('c'), project('d')]} githubUrl="https://github.com/exemple" />,
    )
    const lastItem = () => screen.getAllByRole('listitem').at(-1)
    expect(lastItem()).toHaveClass('md:col-span-2')

    rerender(<Projects projects={[project('a'), project('b'), project('c')]} githubUrl="https://github.com/exemple" />)
    expect(lastItem()).not.toHaveClass('md:col-span-2')
  })
})
