import { act, render, screen } from '@testing-library/react'
import { MockIntersectionObserver } from '../test/intersectionObserverMock.ts'
import { Reveal } from './Reveal.tsx'

describe('Reveal', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('affiche directement le contenu sans IntersectionObserver', () => {
    render(<Reveal>Contenu</Reveal>)
    expect(screen.getByText('Contenu')).not.toHaveClass('motion-safe:opacity-0')
  })

  it('masque le contenu jusqu’à son arrivée à l’écran, puis le laisse visible', () => {
    MockIntersectionObserver.install()
    render(<Reveal>Contenu</Reveal>)
    const wrapper = screen.getByText('Contenu')
    expect(wrapper).toHaveClass('motion-safe:opacity-0')

    act(() => MockIntersectionObserver.triggerAll(wrapper, true))
    expect(wrapper).not.toHaveClass('motion-safe:opacity-0')
    expect(wrapper).toHaveClass('opacity-100')
  })

  it('ne réagit pas tant que le contenu reste hors de l’écran', () => {
    MockIntersectionObserver.install()
    render(<Reveal>Contenu</Reveal>)
    const wrapper = screen.getByText('Contenu')

    act(() => MockIntersectionObserver.triggerAll(wrapper, false))
    expect(wrapper).toHaveClass('motion-safe:opacity-0')
  })
})
