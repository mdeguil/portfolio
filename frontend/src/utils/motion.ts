/** Vrai si le navigateur permet d'animer : `matchMedia` disponible et « réduire les animations » désactivé. */
export function canAnimate() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}
