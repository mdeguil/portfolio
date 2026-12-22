import { useCallback, useEffect, useRef, useState } from 'react'
import { createDrumKit, type Pattern, STEP_SECONDS, STEPS, voices } from '../utils/drumKit.ts'

/** Avance (s) avec laquelle les notes sont programmées : le rythme reste régulier même si la page est occupée. */
const LOOKAHEAD = 0.12
const CHECK_MS = 25

/** Joue `pattern` en boucle. Une case modifiée pendant la lecture s'entend au passage suivant. */
export function useLoopPlayer(pattern: Pattern) {
  const [isPlaying, setIsPlaying] = useState(false)
  /** Case en train d'être jouée, `null` à l'arrêt. */
  const [currentStep, setCurrentStep] = useState<number | null>(null)
  const patternRef = useRef(pattern)
  const contextRef = useRef<AudioContext | null>(null)

  useEffect(() => {
    patternRef.current = pattern
  }, [pattern])

  useEffect(() => {
    const context = contextRef.current
    if (!isPlaying || !context) return

    const kit = createDrumKit(context)
    const timeouts = new Set<number>()
    let step = 0
    let nextTime = context.currentTime + 0.06

    const schedule = () => {
      while (nextTime < context.currentTime + LOOKAHEAD) {
        const scheduled = step
        for (const { id } of voices) {
          if (patternRef.current[id][scheduled]) kit.play(id, scheduled, nextTime)
        }
        // L'affichage suit le son : la case s'allume quand sa note se fait entendre.
        const timeout = window.setTimeout(
          () => {
            timeouts.delete(timeout)
            setCurrentStep(scheduled)
          },
          Math.max(0, (nextTime - context.currentTime) * 1000),
        )
        timeouts.add(timeout)
        step = (step + 1) % STEPS
        nextTime += STEP_SECONDS
      }
    }

    schedule()
    const interval = window.setInterval(schedule, CHECK_MS)
    return () => {
      window.clearInterval(interval)
      for (const timeout of timeouts) window.clearTimeout(timeout)
      kit.dispose()
      setCurrentStep(null)
    }
  }, [isPlaying])

  // Le navigateur garde un contexte audio ouvert tant qu'on ne le ferme pas.
  useEffect(() => () => void contextRef.current?.close(), [])

  /** À appeler depuis un clic : les navigateurs interdisent le son sans action du visiteur. */
  const start = useCallback(() => {
    contextRef.current ??= new AudioContext()
    void contextRef.current.resume()
    setIsPlaying(true)
  }, [])

  const stop = useCallback(() => {
    setIsPlaying(false)
    void contextRef.current?.suspend()
  }, [])

  return { isPlaying, currentStep, start, stop }
}
