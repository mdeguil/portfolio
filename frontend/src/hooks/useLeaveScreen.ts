import { type RefObject, useEffect } from 'react'

/**
 * Appelle `onLeave` quand l'élément sort entièrement de la fenêtre ou que l'onglet est masqué,
 * pour ne pas laisser tourner un jeu ou un son que le visiteur ne voit plus.
 */
export function useLeaveScreen(ref: RefObject<Element | null>, onLeave: () => void) {
  useEffect(() => {
    const element = ref.current
    if (!element) return

    const handleVisibility = () => {
      if (document.hidden) onLeave()
    }
    document.addEventListener('visibilitychange', handleVisibility)

    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            if (entry && !entry.isIntersecting) onLeave()
          })
    observer?.observe(element)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility)
      observer?.disconnect()
    }
  }, [ref, onLeave])
}
