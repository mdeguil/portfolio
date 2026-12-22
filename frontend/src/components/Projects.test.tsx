import { render, screen } from '@testing-library/react'
import { Projects } from './Projects.tsx'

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
})
