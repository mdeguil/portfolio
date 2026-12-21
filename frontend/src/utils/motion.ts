import type { CSSProperties } from 'react'

/** Vrai si le navigateur permet d'animer : `matchMedia` disponible et « réduire les animations » désactivé. */
export function canAnimate() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Rang d'un élément dans une apparition en cascade, exposé en variable CSS `--i`.
 * Les classes le lisent pour décaler l'élément (délai de transition ou d'animation multiplié par `--i`).
 */
export function staggerStyle(index: number) {
  return { '--i': index } as CSSProperties
}
