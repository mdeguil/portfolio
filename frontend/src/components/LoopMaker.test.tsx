import { act, fireEvent, render, screen } from '@testing-library/react'
import { MockIntersectionObserver } from '../test/intersectionObserverMock.ts'
import { STEP_SECONDS, STEPS } from '../utils/drumKit.ts'
import { LoopMaker } from './LoopMaker.tsx'

const playNote = vi.hoisted(() => vi.fn<(voice: string, step: number, time: number) => void>())
const disposeKit = vi.hoisted(() => vi.fn<() => void>())

vi.mock('../utils/drumKit.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../utils/drumKit.ts')>()),
  createDrumKit: () => ({ play: playNote, dispose: disposeKit }),
}))

/** Contexte audio dont l'horloge suit celle des tests. */
class FakeAudioContext {
  static latest: FakeAudioContext
  private readonly startedAt = Date.now()
  resume = vi.fn()
  suspend = vi.fn()
  close = vi.fn()

  constructor() {
    FakeAudioContext.latest = this
  }

  get currentTime() {
    return (Date.now() - this.startedAt) / 1000
  }
}

function playedSteps(voice: string) {
  return playNote.mock.calls.filter(([id]) => id === voice).map(([, step]) => step)
}

/** Fait passer une boucle entière. */
function waitOneLoop() {
  act(() => vi.advanceTimersByTime(STEPS * STEP_SECONDS * 1000))
}

describe('LoopMaker', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    playNote.mockClear()
    disposeKit.mockClear()
    MockIntersectionObserver.install()
    vi.stubGlobal('AudioContext', FakeAudioContext)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('reste silencieuse tant qu’on ne lance pas la lecture', () => {
    render(<LoopMaker />)
    waitOneLoop()
    expect(playNote).not.toHaveBeenCalled()
  })

  it('joue les cases allumées, à intervalles réguliers', () => {
    render(<LoopMaker />)
    fireEvent.click(screen.getByRole('button', { name: 'Écouter' }))
    waitOneLoop()

    expect(playedSteps('kick').slice(0, 3)).toEqual([0, 4, 5])
    const times = playNote.mock.calls.filter(([voice]) => voice === 'kick').map(([, , time]) => time)
    expect((times[1] ?? 0) - (times[0] ?? 0)).toBeCloseTo(4 * STEP_SECONDS)
  })

  it('met en valeur la colonne qui sonne, cases allumées comprises', () => {
    render(<LoopMaker />)
    const kick = screen.getByRole('button', { name: 'Grosse caisse, temps 1' })
    expect(kick).not.toHaveClass('border-paper')
    fireEvent.click(screen.getByRole('button', { name: 'Écouter' }))
    act(() => vi.advanceTimersByTime(100))
    expect(kick).toHaveClass('border-paper')
    expect(kick).not.toHaveClass('border-primary')
    act(() => vi.advanceTimersByTime(STEP_SECONDS * 1000))
    expect(kick).not.toHaveClass('border-paper')
  })

  it('coupe le son et libère le contexte audio en disparaissant', () => {
    const { unmount } = render(<LoopMaker />)
    fireEvent.click(screen.getByRole('button', { name: 'Écouter' }))
    unmount()
    expect(disposeKit).toHaveBeenCalledOnce()
    expect(FakeAudioContext.latest.close).toHaveBeenCalledOnce()
  })

  it('tient compte d’une case modifiée pendant la lecture', () => {
    render(<LoopMaker />)
    fireEvent.click(screen.getByRole('button', { name: 'Écouter' }))
    waitOneLoop()
    fireEvent.click(screen.getByRole('button', { name: 'Tout effacer' }))
    fireEvent.click(screen.getByRole('button', { name: 'Cloche, temps 5' }))
    playNote.mockClear()
    waitOneLoop()

    expect(playedSteps('cloche')).toEqual([4])
    expect(playedSteps('kick')).toEqual([])
  })

  it('s’arrête au second clic et quand elle quitte l’écran', () => {
    render(<LoopMaker />)
    fireEvent.click(screen.getByRole('button', { name: 'Écouter' }))
    fireEvent.click(screen.getByRole('button', { name: 'Arrêter' }))
    expect(FakeAudioContext.latest.suspend).toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'Écouter' }))
    const root = screen.getByRole('group').parentElement as HTMLElement
    act(() => MockIntersectionObserver.triggerAll(root, false))
    playNote.mockClear()
    waitOneLoop()
    expect(playNote).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Écouter' })).toBeInTheDocument()
  })

  it('se parcourt avec les flèches, sans sortir de la grille, avec un seul arrêt de tabulation', () => {
    render(<LoopMaker />)
    const first = screen.getByRole('button', { name: 'Cloche, temps 1' })
    act(() => first.focus())
    fireEvent.keyDown(first, { key: 'ArrowLeft' })
    expect(screen.getByRole('button', { name: 'Cloche, temps 8' })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('button', { name: 'Cloche, temps 8' }), { key: 'ArrowDown' })
    expect(screen.getByRole('button', { name: 'Basse, temps 8' })).toHaveFocus()

    const tabStops = screen.getAllByRole('button', { name: /temps/ }).filter((cell) => cell.tabIndex === 0)
    expect(tabStops).toEqual([screen.getByRole('button', { name: 'Basse, temps 8' })])
  })

  it('efface tout, puis remet la boucle de départ', () => {
    render(<LoopMaker />)
    fireEvent.click(screen.getByRole('button', { name: 'Tout effacer' }))
    expect(screen.queryAllByRole('button', { pressed: true })).toHaveLength(0)
    fireEvent.click(screen.getByRole('button', { name: 'Remettre la boucle' }))
    expect(screen.getByRole('button', { name: 'Grosse caisse, temps 1' })).toHaveAttribute('aria-pressed', 'true')
  })
})
