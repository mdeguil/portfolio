import { isSoundEnabled, playSound, setSoundEnabled, subscribeToSound } from './sound.ts'

describe('effets sonores', () => {
  afterEach(() => {
    setSoundEnabled(false)
    window.localStorage.clear()
    vi.unstubAllGlobals()
  })

  it('sont coupés par défaut', () => {
    expect(isSoundEnabled()).toBe(false)
  })

  it('retiennent le choix du visiteur et préviennent les abonnés', () => {
    const listener = vi.fn()
    const unsubscribe = subscribeToSound(listener)

    setSoundEnabled(true)
    expect(isSoundEnabled()).toBe(true)
    expect(window.localStorage.getItem('portfolio-effets-sonores')).toBe('on')
    expect(listener).toHaveBeenCalledTimes(1)

    unsubscribe()
    setSoundEnabled(false)
    expect(window.localStorage.getItem('portfolio-effets-sonores')).toBe('off')
    expect(listener).toHaveBeenCalledTimes(1)
  })

  it('ne jouent rien tant que le son est coupé', () => {
    const AudioContext = vi.fn()
    vi.stubGlobal('AudioContext', AudioContext)
    playSound('select')
    expect(AudioContext).not.toHaveBeenCalled()
  })

  it('ne cassent rien sans Web Audio', () => {
    expect(() => setSoundEnabled(true)).not.toThrow()
    expect(() => playSound('confirm')).not.toThrow()
  })
})
