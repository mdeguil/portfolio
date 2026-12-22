import { type RefObject, useEffect } from 'react'

/** Distance (px) à laquelle le regard atteint la moitié de sa course. */
const HALF_RANGE = 220
/** Durée d'un clignement, paupières fermées comprises (ms). */
const BLINK_MS = 130
/** Sans rien à suivre depuis ce délai (ms), le regard se promène tout seul. */
const IDLE_MS = 3500

/** Ramène une distance, quelle qu'elle soit, entre -1 et 1. */
function ease(distance: number) {
  return distance / (Math.abs(distance) + HALF_RANGE)
}

/**
 * Donne vie à un portrait : le regard suit la souris, le doigt ou l'élément qui a le focus clavier,
 * et les yeux clignent de temps en temps.
 * Écrit directement sur l'élément, sans rendu React : `--gaze-x` et `--gaze-y` (de -1 à 1) et `data-blink`.
 * Ne fait rien avec « réduire les animations ».
 */
export function useGaze(ref: RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let idleTimeout = 0
    let blinkTimeout = 0
    let isVisible = true
    let lastLookAt = -IDLE_MS
    let target: { x: number; y: number } | null = null

    const setGaze = (x: number, y: number) => {
      element.style.setProperty('--gaze-x', x.toFixed(3))
      element.style.setProperty('--gaze-y', y.toFixed(3))
    }

    const update = () => {
      frame = 0
      if (!target || !isVisible) return
      const rect = element.getBoundingClientRect()
      setGaze(ease(target.x - (rect.left + rect.width / 2)), ease(target.y - (rect.top + rect.height / 2)))
    }

    // Une seule mise à jour par image, même si la souris envoie beaucoup d'événements.
    const lookAt = (x: number, y: number) => {
      target = { x, y }
      lastLookAt = performance.now()
      if (frame === 0) frame = requestAnimationFrame(update)
    }

    const handlePointer = (event: PointerEvent) => lookAt(event.clientX, event.clientY)
    const handleFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return
      const rect = event.target.getBoundingClientRect()
      lookAt(rect.left + rect.width / 2, rect.top + rect.height / 2)
    }

    const live = () => {
      if (isVisible && !document.hidden) {
        element.dataset.blink = ''
        blinkTimeout = window.setTimeout(() => delete element.dataset.blink, BLINK_MS)
        if (performance.now() - lastLookAt > IDLE_MS) {
          // Une fois sur trois, le regard revient de face.
          const isCentered = Math.random() < 0.33
          setGaze(isCentered ? 0 : Math.random() * 1.4 - 0.7, isCentered ? 0 : Math.random() * 0.8 - 0.3)
        }
      }
      idleTimeout = window.setTimeout(live, 2200 + Math.random() * 3200)
    }

    const visibilityObserver =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            isVisible = entry?.isIntersecting ?? true
          })
    visibilityObserver?.observe(element)

    window.addEventListener('pointermove', handlePointer, { passive: true })
    window.addEventListener('pointerdown', handlePointer, { passive: true })
    document.addEventListener('focusin', handleFocus)
    idleTimeout = window.setTimeout(live, 1800)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(idleTimeout)
      window.clearTimeout(blinkTimeout)
      visibilityObserver?.disconnect()
      window.removeEventListener('pointermove', handlePointer)
      window.removeEventListener('pointerdown', handlePointer)
      document.removeEventListener('focusin', handleFocus)
    }
  }, [ref])
}
