import { useEffect, useState } from 'react'

/**
 * Renvoie l'id de la dernière section dont le haut a passé le milieu de la fenêtre,
 * la dernière section quand on est tout en bas de la page, ou `null` en haut de page.
 * `ids` doit être stable entre les rendus (constante de module), dans l'ordre de la page.
 */
export function useActiveSection(ids: readonly string[]) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const { scrollHeight } = document.documentElement
      const isAtBottom =
        scrollHeight > window.innerHeight && window.innerHeight + window.scrollY >= scrollHeight - 2
      if (isAtBottom) {
        setActiveId(ids.at(-1) ?? null)
        return
      }

      const middle = window.innerHeight / 2
      let current: string | null = null
      for (const id of ids) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= middle) current = id
      }
      setActiveId(current)
    }

    // Une seule mise à jour par image, même si le défilement envoie beaucoup d'événements.
    const scheduleUpdate = () => {
      if (frame === 0) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      cancelAnimationFrame(frame)
    }
  }, [ids])

  return activeId
}
