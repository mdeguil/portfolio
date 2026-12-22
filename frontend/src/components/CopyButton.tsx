import { useEffect, useState } from 'react'
import { Button } from './Button.tsx'

type CopyState = 'idle' | 'copied' | 'failed'

/** Durée d'affichage du résultat : l'échec donne une consigne, il faut le temps de la lire. */
const RESULT_MS = { copied: 2000, failed: 5000 } as const

const stateLabels: Record<CopyState, string> = {
  idle: "Copier l'adresse",
  copied: 'Adresse copiée',
  failed: "Copie impossible\u00a0: sélectionnez l'adresse",
}

type CopyButtonProps = {
  value: string
}

/** Copie une valeur (l'adresse e-mail) dans le presse-papiers et confirme le résultat. */
export function CopyButton({ value }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timeout = window.setTimeout(() => setState('idle'), RESULT_MS[state])
    return () => window.clearTimeout(timeout)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  return (
    <>
      <Button variant="secondary" onClick={copy}>
        {/* Largeur du libellé de départ, pour que la confirmation ne décale rien autour. */}
        <span className="inline-block min-w-32.5">{stateLabels[state]}</span>
      </Button>
      {/* Hors du bouton : les lecteurs d'écran n'annoncent pas toujours ce qui change dedans. */}
      <span role="status" className="sr-only">
        {state === 'idle' ? '' : stateLabels[state]}
      </span>
    </>
  )
}
