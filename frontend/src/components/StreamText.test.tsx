import { act, render, screen } from '@testing-library/react'
import { StreamText } from './StreamText.tsx'

function stubMatchMedia(reduceMotion: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reduceMotion && query.includes('reduce'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

const TEXT = 'Je conçois des applications web et mobiles.'

describe('StreamText', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('affiche directement le texte avec « réduire les animations », et le signale terminé', () => {
    stubMatchMedia(true)
    const onDone = vi.fn()
    render(<p data-testid="texte"><StreamText text={TEXT} isActive={false} onDone={onDone} /></p>)
    expect(screen.getByTestId('texte')).toHaveTextContent(new RegExp(`^${TEXT}$`))
    expect(onDone).toHaveBeenCalledTimes(1)
  })

  it('attend d’être actif, puis écrit le texte mot par mot en le gardant lisible par les lecteurs d’écran', () => {
    vi.useFakeTimers()
    stubMatchMedia(false)
    const onDone = vi.fn()
    const { rerender } = render(
      <p data-testid="texte"><StreamText text={TEXT} isActive={false} onDone={onDone} /></p>,
    )
    const paragraph = screen.getByTestId('texte')
    expect(paragraph.querySelector('.sr-only')).toHaveTextContent(TEXT)

    // Inactif : rien ne s'écrit.
    act(() => vi.advanceTimersByTime(1000))
    const visibleLayer = () => paragraph.firstElementChild?.lastElementChild
    expect(visibleLayer()?.textContent).toBe('')

    rerender(<p data-testid="texte"><StreamText text={TEXT} isActive onDone={onDone} /></p>)
    act(() => vi.advanceTimersByTime(100))
    expect(visibleLayer()?.textContent?.length).toBeGreaterThan(0)
    expect(visibleLayer()?.textContent?.length).toBeLessThan(TEXT.length)
    expect(onDone).not.toHaveBeenCalled()

    act(() => vi.advanceTimersByTime(2000))
    expect(paragraph).toHaveTextContent(new RegExp(`^${TEXT}$`))
    expect(paragraph.querySelector('.sr-only')).not.toBeInTheDocument()
    expect(onDone).toHaveBeenCalledTimes(1)
  })

  it('peut écrire lettre par lettre, comme une question tapée', () => {
    vi.useFakeTimers()
    stubMatchMedia(false)
    render(<p data-testid="texte"><StreamText text="Bonjour" isActive unit="char" interval={10} /></p>)
    const visibleLayer = () => screen.getByTestId('texte').firstElementChild?.lastElementChild

    act(() => vi.advanceTimersByTime(30))
    expect(visibleLayer()?.textContent).toBe('Bonj')

    act(() => vi.advanceTimersByTime(100))
    expect(screen.getByTestId('texte')).toHaveTextContent(/^Bonjour$/)
  })
})
