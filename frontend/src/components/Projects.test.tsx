import { render, screen } from '@testing-library/react'
import { Projects } from './Projects.tsx'

describe('Projects', () => {
  it('affiche un message quand il n’y a aucun projet', () => {
    render(<Projects projects={[]} />)
    expect(screen.getByText('Projets à venir.')).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })
})
