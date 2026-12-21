import { useEffect, useState } from 'react'
import { canAnimate } from '../utils/motion.ts'

/** Durée du comptage (ms). */
const DURATION_MS = 700
const STEP_MS = 30

/**
 * Nombre qui compte de 0 jusqu'à `target` quand `isActive` passe à `true`, en ralentissant à la fin.
 * Sans animation possible, `target` est renvoyé directement.
 */
export function useCountUp(target: number, isActive: boolean) {
  const [value, setValue] = useState(() => (canAnimate() ? 0 : target))

  useEffect(() => {
    if (!isActive || !canAnimate()) return
    const startedAt = performance.now()
    const timer = window.setInterval(() => {
      const progress = Math.min((performance.now() - startedAt) / DURATION_MS, 1)
      const eased = 1 - (1 - progress) ** 3
      setValue(Math.round(target * eased))
      if (progress >= 1) window.clearInterval(timer)
    }, STEP_MS)
    return () => window.clearInterval(timer)
  }, [isActive, target])

  return value
}
