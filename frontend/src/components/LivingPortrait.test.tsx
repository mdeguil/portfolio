import { act, fireEvent, render, screen } from '@testing-library/react'
import { LivingPortrait } from './LivingPortrait.tsx'

function stubMatchMedia(reduceMotion: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reduceMotion && query.includes('reduce'),
    media: query,
  }))
}

/** Exécute tout de suite les mises à jour prévues pour l'image suivante. */
function runFramesImmediately() {
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
    callback(0)
    return 0
  })
}

const gaze = (element: Element, axis: 'x' | 'y') =>
  Number((element as SVGElement).style.getPropertyValue(`--gaze-${axis}`))

describe('LivingPortrait', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('est une image décrite avec un texte alternatif, décorative sans', () => {
    const { container } = render(
      <>
        <LivingPortrait crop="bust" alt="Portrait" />
        <LivingPortrait crop="peek" />
      </>,
    )
    expect(screen.getByRole('img', { name: 'Portrait' })).toBeInTheDocument()
    expect(container.querySelectorAll('svg')[1]).toHaveAttribute('aria-hidden', 'true')
  })

  it('suit la souris du regard, sans dépasser la course des yeux', () => {
    runFramesImmediately()
    render(<LivingPortrait crop="bust" alt="Portrait" />)
    const portrait = screen.getByRole('img')

    fireEvent.pointerMove(window, { clientX: 5000, clientY: -5000 })
    expect(gaze(portrait, 'x')).toBeGreaterThan(0.9)
    expect(gaze(portrait, 'x')).toBeLessThan(1)
    expect(gaze(portrait, 'y')).toBeLessThan(-0.9)
  })

  it('regarde l’élément qui reçoit le focus', () => {
    runFramesImmediately()
    render(
      <>
        <LivingPortrait crop="bust" alt="Portrait" />
        <button type="button">Contact</button>
      </>,
    )
    const button = screen.getByRole('button')
    vi.spyOn(button, 'getBoundingClientRect').mockReturnValue({ left: 800, top: 0, width: 100, height: 40 } as DOMRect)

    act(() => button.focus())
    expect(gaze(screen.getByRole('img'), 'x')).toBeGreaterThan(0.7)
  })

  it('cligne des yeux de temps en temps', () => {
    vi.useFakeTimers()
    render(<LivingPortrait crop="bust" alt="Portrait" />)
    const portrait = screen.getByRole('img')
    expect(portrait).not.toHaveAttribute('data-blink')

    vi.advanceTimersByTime(1800)
    expect(portrait).toHaveAttribute('data-blink')
    vi.advanceTimersByTime(200)
    expect(portrait).not.toHaveAttribute('data-blink')
  })

  it('reste immobile avec « réduire les animations »', () => {
    vi.useFakeTimers()
    stubMatchMedia(true)
    runFramesImmediately()
    render(<LivingPortrait crop="bust" alt="Portrait" />)
    const portrait = screen.getByRole('img')

    fireEvent.pointerMove(window, { clientX: 5000, clientY: 0 })
    vi.advanceTimersByTime(1800)
    expect(portrait.style.getPropertyValue('--gaze-x')).toBe('')
    expect(portrait).not.toHaveAttribute('data-blink')
  })
})
