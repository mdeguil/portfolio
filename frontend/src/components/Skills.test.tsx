import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Project, SkillGroup } from '../data/portfolio.ts'
import { Skills } from './Skills.tsx'

const image = { src: '/projet.webp', alt: '' }
const projects: Project[] = [
  { id: 'a', title: 'Projet A', description: '.', tags: ['Java', 'Docker'], image, accent: 'teal' },
  { id: 'b', title: 'Projet B', description: '.', tags: ['Python'], otherSkills: ['Git'], image, accent: 'red' },
  { id: 'c', title: 'Projet C', description: '.', tags: ['Java'], image, accent: 'green' },
]
const groups: SkillGroup[] = [{ id: 'langages', title: 'Langages', skills: ['Java', 'Python', 'Git', 'SQL'] }]

describe('Skills', () => {
  it('annonce les projets de la compétence choisie, puis se désactive au second clic', async () => {
    const user = userEvent.setup()
    render(<Skills groups={groups} projects={projects} />)
    const java = screen.getByRole('button', { name: 'Java' })

    await user.click(java)
    expect(java).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('status')).toHaveTextContent('Java : Projet A, Projet C')

    await user.click(java)
    expect(java).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('ne garde qu’une compétence choisie à la fois', async () => {
    const user = userEvent.setup()
    render(<Skills groups={groups} projects={projects} />)

    await user.click(screen.getByRole('button', { name: 'Java' }))
    await user.click(screen.getByRole('button', { name: 'Python' }))
    expect(screen.getByRole('button', { name: 'Java' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('status')).toHaveTextContent('Python : Projet B')
  })

  it('relie aussi les compétences qui ne sont pas affichées sur la carte du projet', async () => {
    const user = userEvent.setup()
    render(<Skills groups={groups} projects={projects} />)

    await user.click(screen.getByRole('button', { name: 'Git' }))
    expect(screen.getByRole('status')).toHaveTextContent('Git : Projet B')
  })

  it('affiche une simple étiquette pour une compétence sans projet', () => {
    render(<Skills groups={groups} projects={projects} />)
    expect(screen.getByText('SQL')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'SQL' })).not.toBeInTheDocument()
  })

  it('renvoie vers la carte de chaque projet', () => {
    render(<Skills groups={groups} projects={projects} />)
    expect(screen.getByRole('link', { name: 'Projet A' })).toHaveAttribute('href', '#projet-a')
  })
})
