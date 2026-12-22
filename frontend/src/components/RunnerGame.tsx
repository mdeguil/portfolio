import { type KeyboardEvent, type PointerEvent, useCallback, useEffect, useRef, useState } from 'react'
import { useLeaveScreen } from '../hooks/useLeaveScreen.ts'
import { type Game, level, MAX_HEARTS, requestJump, startGame, STEP_SECONDS, stepGame } from '../utils/runner.ts'
import { Button } from './Button.tsx'
import { RunnerScene } from './RunnerScene.tsx'

function countText(count: number, singular: string, plural: string) {
  return `${count} ${count > 1 ? plural : singular}`
}

function describeEnd(game: Game) {
  const score = `${countText(game.collected.length, 'pièce', 'pièces')} sur ${level.coins.length}, ${countText(game.squashed.length, 'bug écrasé', 'bugs écrasés')}.`
  return game.status === 'won' ? `Drapeau atteint\u00a0! ${score}` : `Perdu, plus de cœurs. ${score}`
}

/**
 * Mini-jeu de plateforme : le personnage court seul, le visiteur le fait sauter (Espace, flèche haut, clic ou toucher).
 * Ne démarre que sur demande et se met en pause dès que le visiteur s'occupe d'autre chose.
 */
export function RunnerGame() {
  const stageRef = useRef<HTMLDivElement>(null)
  /** `null` : pas encore de partie. */
  const [game, setGame] = useState<Game | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const isRunning = game?.status === 'playing' && !isPaused

  useEffect(() => {
    if (!isRunning) return
    let frame = 0
    let last: number | null = null
    let remainder = 0

    const tick = (now: number) => {
      // Après un ralentissement, la partie reprend où elle en était au lieu de rattraper le temps perdu.
      remainder += Math.min((now - (last ?? now)) / 1000, 0.1)
      last = now
      const steps = Math.floor(remainder / STEP_SECONDS)
      remainder -= steps * STEP_SECONDS
      setGame((current) => {
        let next = current
        for (let step = 0; next && step < steps; step++) next = stepGame(next, level, STEP_SECONDS)
        return next
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isRunning])

  const pause = useCallback(() => setIsPaused(true), [])
  useLeaveScreen(stageRef, pause)

  const play = () => {
    // Le jeu lit les touches tant qu'il a le focus : ailleurs sur la page, Espace garde son rôle normal.
    stageRef.current?.focus({ preventScroll: true })
    setIsPaused(false)
    setGame((current) => (current?.status === 'playing' ? current : startGame()))
  }

  const jump = () => setGame((current) => current && requestJump(current))

  const handleKeyDown = (event: KeyboardEvent) => {
    // Un bouton de la scène garde ses touches habituelles.
    if (event.target !== event.currentTarget) return
    if (event.key === ' ' || event.key === 'ArrowUp') {
      // Même partie finie : un appui de trop ferait défiler la page et disparaître le résultat.
      event.preventDefault()
      if (isRunning && !event.repeat) jump()
    } else if (event.key === 'Escape') {
      pause()
    }
  }

  const handlePointerDown = (event: PointerEvent) => {
    if (isRunning && event.button === 0) jump()
  }

  const isOver = game !== null && game.status !== 'playing'
  const hearts = game?.hearts ?? MAX_HEARTS

  return (
    <div
      ref={stageRef}
      role="group"
      aria-label="Mini-jeu : Espace ou flèche haut pour sauter, Échap pour mettre en pause"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) pause()
      }}
      className="tone-iris relative h-72 touch-manipulation overflow-hidden rounded-lg -outline-offset-4 select-none md:h-80"
    >
      <RunnerScene game={game ?? startGame()} level={level} />

      <div className="absolute inset-x-4 top-4 flex justify-between text-title-md md:inset-x-6">
        <span className="flex gap-1">
          <span className="sr-only">{countText(hearts, 'cœur restant', 'cœurs restants')}</span>
          {Array.from({ length: MAX_HEARTS }, (_, index) => (
            <svg
              key={index}
              aria-hidden="true"
              viewBox="0 0 24 22"
              className={`h-5 w-5 stroke-ink stroke-2 ${index < hearts ? 'fill-shirt' : 'fill-transparent'}`}
            >
              <path d="M12 20.5C4 14.5 1.5 11 1.5 7A5.3 5.3 0 0 1 12 4.8 5.3 5.3 0 0 1 22.5 7C22.5 11 20 14.5 12 20.5Z" />
            </svg>
          ))}
        </span>
        <span>
          {game?.collected.length ?? 0} / {level.coins.length}
          <span className="sr-only"> pièces</span>
        </span>
      </div>

      {!isRunning && (
        <div className="absolute inset-x-0 top-0 flex h-3/5 flex-col items-center justify-center gap-3 px-20 text-center">
          <p className="max-w-md text-label-lg text-balance">
            {isOver ? describeEnd(game) : 'Espace, clic ou toucher pour sauter'}
          </p>
          <Button variant="primary" onClick={play}>
            {isOver ? 'Rejouer' : game ? 'Reprendre' : 'Jouer'}
          </Button>
        </div>
      )}

      <p role="status" className="sr-only">
        {isOver && describeEnd(game)}
      </p>
    </div>
  )
}
