import { act, render, screen } from '@testing-library/react'
import { MockIntersectionObserver } from '../test/intersectionObserverMock.ts'
import { WaveText } from './WaveText.tsx'

describe('WaveText', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('garde un nom accessible en un seul morceau malgré les lettres découpées', () => {
    render(<h2><WaveText text="Mes projets" /></h2>)
    expect(screen.getByRole('heading', { name: 'Mes projets' })).toBeInTheDocument()
  })

  it('attend d’être à l’écran pour lancer la vague', () => {
    MockIntersectionObserver.install()
    render(<h2><WaveText text="Projets" /></h2>)
    const wrapper = screen.getByRole('heading').firstElementChild
    if (!wrapper) throw new Error('élément du texte introuvable')
    expect(wrapper).toHaveClass('[--play:paused]')

    act(() => MockIntersectionObserver.triggerAll(wrapper, true))
    expect(wrapper).toHaveClass('[--play:running]')
  })
})
