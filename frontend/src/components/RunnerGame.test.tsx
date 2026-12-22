import { act, fireEvent, render, screen } from '@testing-library/react'
import { MockIntersectionObserver } from '../test/intersectionObserverMock.ts'
import { RunnerGame } from './RunnerGame.tsx'

/** Laisse passer du temps de jeu : `requestAnimationFrame` suit l'horloge simulée. */
function wait(seconds: number) {
  act(() => vi.advanceTimersByTime(seconds * 1000))
}

describe('RunnerGame', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    MockIntersectionObserver.install()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  function start() {
    render(<RunnerGame />)
    fireEvent.click(screen.getByRole('button', { name: 'Jouer' }))
    return screen.getByRole('group', { name: /Mini-jeu/ })
  }

  it('attend le visiteur pour démarrer, puis prend le focus pour lire les touches', () => {
    const stage = start()
    expect(stage).toHaveFocus()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('garde la touche Espace pour elle, même en pause, mais la laisse à ses boutons', () => {
    const stage = start()
    expect(fireEvent.keyDown(stage, { key: ' ' })).toBe(false)
    fireEvent.keyDown(stage, { key: 'Escape' })
    expect(fireEvent.keyDown(stage, { key: ' ' })).toBe(false)
    expect(fireEvent.keyDown(screen.getByRole('button', { name: 'Reprendre' }), { key: ' ' })).toBe(true)
  })

  /** Pièces ramassées, d'après le compteur affiché. */
  function coins(stage: HTMLElement) {
    return Number(/(\d+) \/ 23/.exec(stage.textContent ?? '')?.[1])
  }

  // La troisième pièce du niveau est en hauteur, au-dessus du premier bug : on ne la prend qu'en sautant.
  it.each([
    ['Espace', (stage: HTMLElement) => fireEvent.keyDown(stage, { key: ' ' })],
    ['flèche haut', (stage: HTMLElement) => fireEvent.keyDown(stage, { key: 'ArrowUp' })],
    ['clic ou toucher', (stage: HTMLElement) => fireEvent.pointerDown(stage, { button: 0 })],
  ])('saute avec : %s', (_, jump) => {
    const stage = start()
    wait(2.15)
    expect(coins(stage)).toBe(2)
    jump(stage)
    wait(0.5)
    expect(coins(stage)).toBe(3)
  })

  it('se met en pause avec Échap et reprend la même partie', () => {
    const stage = start()
    wait(1.5)
    const before = coins(stage)
    expect(before).toBeGreaterThan(0)
    fireEvent.keyDown(stage, { key: 'Escape' })
    fireEvent.click(screen.getByRole('button', { name: 'Reprendre' }))
    expect(coins(stage)).toBe(before)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('se met en pause quand le visiteur va ailleurs dans la page', () => {
    const stage = start()
    fireEvent.blur(stage, { relatedTarget: document.body })
    expect(screen.getByRole('button', { name: 'Reprendre' })).toBeInTheDocument()
  })

  it('se met en pause en sortant de l’écran', () => {
    const stage = start()
    act(() => MockIntersectionObserver.triggerAll(stage, false))
    expect(screen.getByRole('button', { name: 'Reprendre' })).toBeInTheDocument()
  })

  it('se met en pause quand l’onglet est masqué', () => {
    start()
    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true)
    fireEvent(document, new Event('visibilitychange'))
    expect(screen.getByRole('button', { name: 'Reprendre' })).toBeInTheDocument()
    hidden.mockRestore()
  })

  it('annonce la défaite et propose de rejouer', () => {
    start()
    wait(30)
    expect(screen.getByRole('status')).toHaveTextContent(/^Perdu, plus de cœurs\. \d+ pièces? sur 23/)
    fireEvent.click(screen.getByRole('button', { name: 'Rejouer' }))
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    expect(screen.getByText('3 cœurs restants')).toBeInTheDocument()
  })
})
