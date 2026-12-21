import { act, render, screen } from '@testing-library/react'
import { MockIntersectionObserver } from '../test/intersectionObserverMock.ts'
import { Section } from './Section.tsx'

function stubMatchMedia(reduceMotion: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reduceMotion && query.includes('reduce'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

describe('Section', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('affiche la question et le titre d’emblée avec « réduire les animations »', () => {
    stubMatchMedia(true)
    render(<Section id="projets" title="Projets" prompt="Montre-moi tes projets">Contenu</Section>)
    expect(screen.getByText('Montre-moi tes projets')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Projets' })).toHaveClass('opacity-100')
    expect(screen.getByRole('region', { name: 'Projets' })).toHaveAttribute('id', 'projets')
  })

  it('tape la question quand la section arrive à l’écran, puis dévoile le titre', () => {
    vi.useFakeTimers()
    stubMatchMedia(false)
    MockIntersectionObserver.install()
    render(<Section id="projets" title="Projets" prompt="Montre-moi">Contenu</Section>)
    const heading = screen.getByRole('heading', { level: 2, name: 'Projets' })
    expect(heading).toHaveClass('motion-safe:opacity-0')

    act(() => MockIntersectionObserver.triggerAll(heading.parentElement as Element, true))
    act(() => vi.advanceTimersByTime(1000))
    expect(heading).toHaveClass('opacity-100')
    expect(heading.previousElementSibling).toHaveTextContent(/Montre-moi$/)
  })
})
