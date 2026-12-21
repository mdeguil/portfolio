import { act, fireEvent, render, screen, within } from '@testing-library/react'
import type { Profile } from '../data/portfolio.ts'
import { Hero } from './Hero.tsx'

const profile: Profile = {
  name: 'Jeanne Dupont',
  role: 'Développeuse',
  pitch: 'Je crée des applications.',
  about: '.',
  facts: [],
  contactPitch: '.',
  email: 'jeanne@exemple.fr',
  githubUrl: 'https://github.com/exemple',
  linkedinUrl: 'https://linkedin.com/in/exemple',
}

const stats = { projects: 6, skills: 1, steps: 4 }

function stubMatchMedia(reduceMotion: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reduceMotion && query.includes('reduce'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

// Chaque étape programme la suivante après un rendu : on avance le temps par petits pas,
// chacun dans son `act`, pour que React applique les effets entre deux pas.
function advance(ms: number) {
  for (let elapsed = 0; elapsed < ms; elapsed += 50) act(() => vi.advanceTimersByTime(50))
}

describe('Hero', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('affiche tout d’emblée avec « réduire les animations », avec les vrais chiffres du profil', () => {
    stubMatchMedia(true)
    render(<Hero profile={profile} stats={stats} />)
    expect(screen.getByRole('heading', { level: 1, name: 'Jeanne Dupont' })).toBeInTheDocument()
    expect(screen.getByText('Développeuse')).toBeInTheDocument()
    expect(screen.getByText('Je crée des applications.')).toBeInTheDocument()
    expect(screen.getByText('Profil lu · 6 projets · 1 compétence · 4 étapes')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Suggestions' })).toHaveClass('opacity-100')
  })

  it('propose des suggestions qui mènent aux sections', () => {
    stubMatchMedia(true)
    render(<Hero profile={profile} stats={stats} />)
    const suggestions = screen.getByRole('navigation', { name: 'Suggestions' })
    expect(within(suggestions).getByRole('link', { name: 'Voir mes projets' })).toHaveAttribute('href', '#projets')
    expect(within(suggestions).getByRole('link', { name: 'Me contacter' })).toHaveAttribute('href', '#contact')
  })

  it('n’affiche pas le bouton « rejouer » avec « réduire les animations »', () => {
    stubMatchMedia(true)
    render(<Hero profile={profile} stats={stats} />)
    expect(screen.queryByRole('button', { name: 'Rejouer la présentation' })).not.toBeInTheDocument()
  })

  it('déroule la session : étapes de lecture, résumé chiffré, réponse, puis suggestions', () => {
    vi.useFakeTimers()
    stubMatchMedia(false)
    render(<Hero profile={profile} stats={stats} />)
    const suggestions = screen.getByRole('navigation', { name: 'Suggestions' })
    expect(screen.getByText('Lecture du profil…')).toBeInTheDocument()
    expect(suggestions).toHaveClass('motion-safe:opacity-0')

    advance(1000)
    expect(screen.getByText('Parcours des projets…')).toBeInTheDocument()
    expect(suggestions).toHaveClass('motion-safe:opacity-0')

    advance(2000)
    expect(screen.getByText('Profil lu · 6 projets · 1 compétence · 4 étapes')).toBeInTheDocument()
    expect(suggestions).toHaveClass('opacity-100')
  })

  it('rejoue la session depuis le début', () => {
    vi.useFakeTimers()
    stubMatchMedia(false)
    render(<Hero profile={profile} stats={stats} />)
    // La session est remontée à chaque relance : les suggestions sont recherchées à nouveau.
    const suggestions = () => screen.getByRole('navigation', { name: 'Suggestions' })
    advance(3000)
    expect(suggestions()).toHaveClass('opacity-100')

    fireEvent.click(screen.getByRole('button', { name: 'Rejouer la présentation' }))
    expect(screen.getByText('Lecture du profil…')).toBeInTheDocument()
    expect(suggestions()).toHaveClass('motion-safe:opacity-0')

    advance(3000)
    expect(screen.getByText('Profil lu · 6 projets · 1 compétence · 4 étapes')).toBeInTheDocument()
    expect(suggestions()).toHaveClass('opacity-100')
  })
})
