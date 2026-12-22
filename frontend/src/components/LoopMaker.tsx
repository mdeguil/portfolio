import { type KeyboardEvent, useCallback, useRef, useState } from 'react'
import { useLeaveScreen } from '../hooks/useLeaveScreen.ts'
import { useLoopPlayer } from '../hooks/useLoopPlayer.ts'
import { emptyPattern, startPattern, STEPS, toggleStep, voices } from '../utils/drumKit.ts'
import { Button } from './Button.tsx'

const cellFillClasses = {
  on: 'bg-primary',
  off: 'bg-surface-container',
} as const

const cellStateClasses = {
  // Colonne en train de sonner : s'allume d'un coup, s'éteint en douceur.
  current: 'border-paper duration-0 motion-safe:scale-y-115',
  on: 'border-primary duration-150',
  off: 'border-outline-strong duration-150 hover:border-primary',
} as const

const moves: Record<string, { row: number; step: number }> = {
  ArrowUp: { row: -1, step: 0 },
  ArrowDown: { row: 1, step: 0 },
  ArrowLeft: { row: 0, step: -1 },
  ArrowRight: { row: 0, step: 1 },
}

/** Boîte à rythmes : une ligne par instrument, une colonne par temps. Se tait quand elle quitte l'écran. */
export function LoopMaker() {
  const ref = useRef<HTMLDivElement>(null)
  const [pattern, setPattern] = useState(startPattern)
  // Une seule case dans l'ordre de tabulation, les flèches vont de l'une à l'autre : sinon, 40 arrêts au clavier.
  const [tabStop, setTabStop] = useState({ row: 0, step: 0 })
  const { isPlaying, currentStep, start, stop } = useLoopPlayer(pattern)
  const isEmpty = voices.every(({ id }) => !pattern[id].includes(true))

  const handleLeave = useCallback(() => stop(), [stop])
  useLeaveScreen(ref, handleLeave)

  const handleKeyDown = (event: KeyboardEvent) => {
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    const row = (tabStop.row + move.row + voices.length) % voices.length
    const step = (tabStop.step + move.step + STEPS) % STEPS
    ref.current?.querySelector<HTMLButtonElement>(`[data-cell="${row}-${step}"]`)?.focus()
  }

  return (
    <div ref={ref} className="tone-shirt flex flex-1 flex-col gap-6 rounded-lg p-4 md:p-6">
      <div role="group" aria-label="Boucle à composer, flèches pour changer de case" onKeyDown={handleKeyDown} className="flex flex-1 flex-col gap-2">
        {voices.map((voice, row) => (
          // Sur mobile, le nom passe au-dessus : les cases restent assez larges pour le doigt.
          <div key={voice.id} className="flex flex-1 flex-wrap items-stretch gap-1 sm:flex-nowrap md:gap-1.5">
            <span className="w-full shrink-0 text-label-sm sm:w-24 sm:self-center">{voice.label}</span>
            {pattern[voice.id].map((isOn, step) => (
              <button
                // Une case par temps, à place fixe.
                key={step}
                type="button"
                data-cell={`${row}-${step}`}
                aria-label={`${voice.label}, temps ${step + 1}`}
                aria-pressed={isOn}
                tabIndex={tabStop.row === row && tabStop.step === step ? 0 : -1}
                onFocus={() => setTabStop({ row, step })}
                onClick={() => setPattern((current) => toggleStep(current, voice.id, step))}
                className={`min-h-10 min-w-0 flex-1 cursor-pointer rounded-md border-2 transition ease-out md:min-h-11 ${cellFillClasses[isOn ? 'on' : 'off']} ${cellStateClasses[currentStep === step ? 'current' : isOn ? 'on' : 'off']}`}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="primary" onClick={isPlaying ? stop : start}>
          {isPlaying ? 'Arrêter' : 'Écouter'}
        </Button>
        <Button variant="secondary" onClick={() => setPattern(isEmpty ? startPattern : emptyPattern)}>
          {isEmpty ? 'Remettre la boucle' : 'Tout effacer'}
        </Button>
      </div>
    </div>
  )
}
