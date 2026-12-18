import { useEffect, useRef, useState } from 'react'

/**
 * Indique si l'élément est entré au moins une fois dans la fenêtre.
 * Sans IntersectionObserver (vieux navigateur, tests), l'élément est considéré visible.
 */
export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [isInView, setIsInView] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const element = ref.current
    if (!element || isInView) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [isInView, threshold])

  return { ref, isInView }
}
