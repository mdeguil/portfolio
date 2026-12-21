import { act, render, screen } from '@testing-library/react'
import { MockIntersectionObserver } from '../test/intersectionObserverMock.ts'
import { TypewriterText } from './TypewriterText.tsx'

function stubMatchMedia(reduceMotion: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reduceMotion && query.includes('reduce'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

const TEXT = 'Bonjour, voyageur.'

describe('TypewriterText', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('affiche directement le texte quand l’animation est impossible', () => {
    render(<p><TypewriterText text={TEXT} /></p>)
    expect(screen.getByText(TEXT)).toBeInTheDocument()
  })

  it('affiche directement le texte avec « réduire les animations »', () => {
    MockIntersectionObserver.install()
    stubMatchMedia(true)
    render(<p data-testid="texte"><TypewriterText text={TEXT} /></p>)
    expect(screen.getByTestId('texte')).toHaveTextContent(new RegExp(`^${TEXT}$`))
  })

  it('écrit le texte lettre par lettre à son arrivée à l’écran, en le gardant lisible par les lecteurs d’écran', () => {
    vi.useFakeTimers()
    MockIntersectionObserver.install()
    stubMatchMedia(false)
    render(<p data-testid="texte"><TypewriterText text={TEXT} delay={100} /></p>)
    const paragraph = screen.getByTestId('texte')
    // Texte complet pour les lecteurs d'écran, dès le départ.
    expect(paragraph.querySelector('.sr-only')).toHaveTextContent(TEXT)

    const wrapper = paragraph.firstElementChild
    if (!wrapper) throw new Error('élément du texte introuvable')
    act(() => MockIntersectionObserver.triggerAll(wrapper, true))
    act(() => vi.advanceTimersByTime(200))
    // Dernier calque : le texte en cours d'écriture, suivi du curseur.
    const typing = wrapper.lastElementChild
    expect(typing?.textContent?.length).toBeGreaterThan(0)
    expect(typing?.textContent?.length).toBeLessThan(TEXT.length)

    act(() => vi.advanceTimersByTime(2000))
    expect(paragraph).toHaveTextContent(new RegExp(`^${TEXT}$`))
    expect(paragraph.querySelector('.sr-only')).not.toBeInTheDocument()
  })
})
