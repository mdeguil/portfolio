import type { PointerEvent } from 'react'

/**
 * Pose la position du pointeur, relative à l'élément, dans les variables CSS
 * `--pointer-x` et `--pointer-y` (utilisées par `bg-spotlight`, `border-spotlight`, `bg-grid-spotlight`).
 * Écrit directement le style : aucun rendu React à chaque mouvement.
 */
export function trackPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return
  const element = event.currentTarget
  const rect = element.getBoundingClientRect()
  element.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`)
  element.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`)
}
