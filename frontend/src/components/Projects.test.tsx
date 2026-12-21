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

  it('met le premier projet en avant, en pleine largeur', () => {
    render(<Projects projects={[project('a'), project('b'), project('c')]} githubUrl="https://github.com/exemple" />)
    const [first] = screen.getAllByRole('listitem')
    expect(first).toHaveClass('md:col-span-2')
    expect(within(first!).getByRole('heading', { name: 'Projet a' })).toHaveClass('text-headline-md')
  })

  it('passe en pleine largeur le dernier projet quand il est seul sur sa ligne', () => {
    const { rerender } = render(
      <Projects projects={[project('a'), project('b'), project('c'), project('d')]} githubUrl="https://github.com/exemple" />,
    )
    const lastItem = () => screen.getAllByRole('listitem').at(-1)
    expect(lastItem()).toHaveClass('md:col-span-2')

    rerender(<Projects projects={[project('a'), project('b'), project('c')]} githubUrl="https://github.com/exemple" />)
    expect(lastItem()).not.toHaveClass('md:col-span-2')
  })
})
