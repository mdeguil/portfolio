import { act, fireEvent, render, screen } from '@testing-library/react'
import type { AgentStep } from '../data/portfolio.ts'
import { MockIntersectionObserver } from '../test/intersectionObserverMock.ts'
import { AgentRelay } from './AgentRelay.tsx'

const steps: AgentStep[] = [
  { station: 'Code', outcome: 'ok', text: 'Écriture' },
  { station: 'Relecture', outcome: 'alert', text: 'Faille trouvée' },
  { station: 'Commit', outcome: 'ok', text: 'Accord donné' },
]

/** Étape mise en avant : les autres restent lisibles, mais plus fines. */
function currentStep() {
  return screen.getAllByRole('listitem').find((item) => item.classList.contains('font-bold'))?.textContent
}

describe('AgentRelay', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('donne tout le texte dès le départ et avance étape par étape jusqu’à la dernière', () => {
    render(<AgentRelay steps={steps} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(currentStep()).toContain('Écriture')
    act(() => vi.advanceTimersByTime(2200))
    expect(currentStep()).toContain('Faille trouvée')
    act(() => vi.advanceTimersByTime(2200))
    act(() => vi.advanceTimersByTime(10_000))
    expect(currentStep()).toContain('Accord donné')
  })

  it('attend d’être à l’écran pour commencer', () => {
    MockIntersectionObserver.install()
    const { container } = render(<AgentRelay steps={steps} />)
    act(() => vi.advanceTimersByTime(10_000))
    expect(currentStep()).toContain('Écriture')
    act(() => MockIntersectionObserver.triggerAll(container.firstElementChild as Element, true))
    act(() => vi.advanceTimersByTime(2200))
    expect(currentStep()).toContain('Faille trouvée')
  })

  it('peut être rejoué une fois terminé', () => {
    render(<AgentRelay steps={steps} />)
    act(() => vi.advanceTimersByTime(2200))
    act(() => vi.advanceTimersByTime(2200))
    const replay = screen.getByRole('button', { name: "Rejouer l'échange" })
    replay.focus()
    fireEvent.click(replay)
    expect(currentStep()).toContain('Écriture')
    expect(replay).toBeVisible()
    expect(replay).toHaveFocus()
  })

  it('montre directement le résultat avec « réduire les animations »', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    render(<AgentRelay steps={steps} />)
    expect(currentStep()).toContain('Accord donné')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
