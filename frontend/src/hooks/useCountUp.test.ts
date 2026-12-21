import { act, renderHook } from '@testing-library/react'
import { useCountUp } from './useCountUp.ts'

function stubMatchMedia(reduceMotion: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reduceMotion && query.includes('reduce'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

describe('useCountUp', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('renvoie directement la valeur finale avec « réduire les animations »', () => {
    stubMatchMedia(true)
    const { result } = renderHook(() => useCountUp(22, false))
    expect(result.current).toBe(22)
  })

  it('part de 0, attend d’être actif, puis compte jusqu’à la valeur finale', () => {
    vi.useFakeTimers()
    stubMatchMedia(false)
    const { result, rerender } = renderHook(({ isActive }) => useCountUp(22, isActive), {
      initialProps: { isActive: false },
    })
    act(() => vi.advanceTimersByTime(1000))
    expect(result.current).toBe(0)

    rerender({ isActive: true })
    act(() => vi.advanceTimersByTime(150))
    expect(result.current).toBeGreaterThan(0)
    expect(result.current).toBeLessThan(22)

    act(() => vi.advanceTimersByTime(1000))
    expect(result.current).toBe(22)
  })
})
