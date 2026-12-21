import type { PointerEvent } from 'react'

/**
 * Pose la position du pointeur, relative à l'élément, dans les variables CSS
 * `--pointer-x` et `--pointer-y` (utilisées par `bg-spotlight`, `border-spotlight`, `bg-grid-spotlight`),
 * et en proportion de sa taille (0 à 1) dans `--pointer-px` et `--pointer-py` (utilisées par `tilt-3d`).
 * Écrit directement le style : aucun rendu React à chaque mouvement.
 */
export function trackPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return
  const element = event.currentTarget
  const rect = element.getBoundingClientRect()
  element.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`)
  element.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`)
  if (rect.width > 0 && rect.height > 0) {
    element.style.setProperty('--pointer-px', `${(event.clientX - rect.left) / rect.width}`)
    element.style.setProperty('--pointer-py', `${(event.clientY - rect.top) / rect.height}`)
  }
}
