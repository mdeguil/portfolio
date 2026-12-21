import { useEffect, useState } from 'react'
import { CheckIcon } from './icons/CheckIcon.tsx'
import { CopyIcon } from './icons/CopyIcon.tsx'

/** Durée d'affichage de la confirmation « Copiée » (ms). */
const CONFIRMATION_MS = 2000

type CopyState = 'idle' | 'copied' | 'failed'

const stateLabels: Record<CopyState, string> = {
  idle: "Copier l'adresse",
  copied: 'Adresse copiée',
  failed: 'Copie impossible : sélectionnez l’adresse',
}

type CopyButtonProps = {
  value: string
}

/** Copie une valeur (l'adresse e-mail) dans le presse-papiers et confirme le résultat. */
export function CopyButton({ value }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timeout = window.setTimeout(() => setState('idle'), CONFIRMATION_MS)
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
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-outline bg-surface-panel px-4 font-mono text-code-md text-on-surface transition-colors duration-150 ease-out hover:border-outline-strong"
    >
      {state === 'copied' ? (
        <CheckIcon className="h-4 w-4 shrink-0 text-success motion-safe:animate-pop-in" />
      ) : (
        <CopyIcon className="h-4 w-4 shrink-0" />
      )}
      {/* Annoncé par les lecteurs d'écran quand le libellé change. */}
      <span aria-live="polite">{stateLabels[state]}</span>
    </button>
  )
}
