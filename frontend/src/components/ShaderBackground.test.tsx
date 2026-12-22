import { render } from '@testing-library/react'
import { ShaderBackground } from './ShaderBackground.tsx'

/** Faux contexte WebGL : chaque méthode est une fonction espion qui réussit. */
function createFakeGl() {
  const methods = new Map<string, ReturnType<typeof vi.fn>>()
  return new Proxy({} as Record<string, unknown>, {
    get(_, name: string) {
      if (name === 'getShaderParameter' || name === 'getProgramParameter') return () => true
      if (name === 'getAttribLocation') return () => 0
      if (name.toUpperCase() === name) return 0
      if (!methods.has(name)) methods.set(name, vi.fn(() => ({})))
      return methods.get(name)
    },
  })
}

function stubMatchMedia(reduceMotion: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reduceMotion && query.includes('reduce'),
    media: query,
  }))
}

describe('ShaderBackground', () => {
  let gl: Record<string, unknown>
  let frames: FrameRequestCallback[]

  function withWebGl() {
    gl = createFakeGl()
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(gl as unknown as RenderingContext)
    frames = []
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => frames.push(callback))
    vi.stubGlobal('cancelAnimationFrame', vi.fn())
  }

  /** Exécute les images en attente, comme le ferait le navigateur. */
  function runFrames() {
    const pending = frames
    frames = []
    for (const callback of pending) callback(performance.now())
  }

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('masque le canvas quand le navigateur n’a pas WebGL', () => {
    const { container } = render(<ShaderBackground />)
    expect(container.querySelector('canvas')).not.toBeVisible()
  })

  it('dessine en boucle, puis arrête tout au démontage', () => {
    withWebGl()
    stubMatchMedia(false)
    const removeListener = vi.spyOn(window, 'removeEventListener')
    const { container, unmount } = render(<ShaderBackground />)
    expect(container.querySelector('canvas')).toBeVisible()

    runFrames()
    runFrames()
    expect(gl.drawArrays).toHaveBeenCalledTimes(2)
    expect(frames).toHaveLength(1)

    unmount()
    expect(cancelAnimationFrame).toHaveBeenCalled()
    expect(removeListener).toHaveBeenCalledWith('pointermove', expect.any(Function))
    expect(gl.deleteProgram).toHaveBeenCalled()
  })

  it('dessine une seule image fixe avec « réduire les animations »', () => {
    withWebGl()
    stubMatchMedia(true)
    render(<ShaderBackground />)

    runFrames()
    expect(gl.drawArrays).toHaveBeenCalledTimes(1)
    expect(frames).toHaveLength(0)
  })

  it('centre l’iris sur le visage du portrait, à l’échelle du portrait', () => {
    withWebGl()
    stubMatchMedia(false)
    // jsdom ne calcule pas de mise en page : un fond de 1000 × 500 avec un portrait de 400 × 400 en bas à droite.
    vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 1000,
      height: 500,
    } as DOMRect)
    const portrait = document.createElement('div')
    vi.spyOn(portrait, 'getBoundingClientRect').mockReturnValue({
      left: 600,
      top: 100,
      width: 400,
      height: 400,
    } as DOMRect)

    render(<ShaderBackground centerRef={{ current: portrait }} />)

    // Visage à 45 % de la hauteur du portrait : 100 + 180 = 280 px du haut, soit 0,44 en partant du bas.
    const [, x, y] = vi.mocked(gl.uniform2f as (...args: number[]) => void).mock.lastCall ?? []
    expect(x).toBeCloseTo(0.8)
    expect(y).toBeCloseTo(0.44)
    // Rayon : 56 % de la largeur du portrait, en hauteurs de fond.
    const [, radius] = vi.mocked(gl.uniform1f as (...args: number[]) => void).mock.lastCall ?? []
    expect(radius).toBeCloseTo(0.448)
  })
})
