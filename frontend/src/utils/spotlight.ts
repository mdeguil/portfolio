import type { PointerEvent } from 'react'

/**
 * Place le halo de `bg-spotlight` sous le pointeur, en coordonnées de l'élément survolé.
 * À brancher sur `onPointerMove` : seules deux variables CSS changent, sans rendu React.
 */
export function trackSpotlight(event: PointerEvent<HTMLElement>) {
  const element = event.currentTarget
  const rect = element.getBoundingClientRect()
  element.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
  element.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
}
