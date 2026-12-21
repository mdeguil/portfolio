import { act, render, screen } from '@testing-library/react'
import { MockIntersectionObserver } from '../test/intersectionObserverMock.ts'
import { DecodeText } from './DecodeText.tsx'

function stubMatchMedia(reduceMotion: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reduceMotion && query.includes('reduce'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

describe('DecodeText', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('affiche directement le texte quand l’animation est impossible', () => {
    render(<h2><DecodeText text="Projets" /></h2>)
    expect(screen.getByRole('heading', { name: 'Projets' })).toHaveTextContent(/^Projets$/)
  })

  it('affiche directement le texte avec « réduire les animations »', () => {
    MockIntersectionObserver.install()
    stubMatchMedia(true)
    render(<h2><DecodeText text="Projets" /></h2>)
    expect(screen.getByRole('heading', { name: 'Projets' })).toHaveTextContent(/^Projets$/)
  })

  it('garde le vrai texte accessible pendant le décodage, puis affiche le texte final', () => {
    vi.useFakeTimers()
    MockIntersectionObserver.install()
    stubMatchMedia(false)
    render(<h2><DecodeText text="Projets" delay={100} /></h2>)
    const heading = screen.getByRole('heading', { name: 'Projets' })
    expect(heading.textContent).not.toBe('Projets')

    const wrapper = heading.firstElementChild
    if (!wrapper) throw new Error('élément du texte introuvable')
    act(() => MockIntersectionObserver.triggerAll(wrapper, true))
    act(() => vi.advanceTimersByTime(2000))

    expect(screen.getByRole('heading', { name: 'Projets' })).toHaveTextContent(/^Projets$/)
  })
})
