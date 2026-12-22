import headImage from '../assets/portrait/tete.webp'
import { bugX, type Game, GROUND_Y, type Level, VIEW_HEIGHT } from '../utils/runner.ts'

/** Largeur de monde visible au plus ; un écran étroit en montre moins, à la même échelle. */
const VIEW_WIDTH = 1480
/** Place du joueur à l'écran. */
const PLAYER_SCREEN_X = 130

/** Personnage : tête du portrait, t-shirt et jambes dessinés. Le point (0, 0) est entre ses pieds. */
function Player({ game }: { game: Game }) {
  const isAirborne = game.y < GROUND_Y
  const stride = game.time === 0 ? 0 : isAirborne ? 26 : Math.sin(game.time * 20) * 32
  const isHurt = game.time < game.safeUntil

  return (
    <g
      transform={`translate(${game.x} ${game.y}) rotate(${isAirborne ? Math.max(-8, Math.min(10, game.velocityY / 90)) : 0})`}
      className={isHurt ? 'opacity-50' : undefined}
    >
      <g strokeWidth="8" strokeLinecap="round" className="stroke-ink">
        <path d="M-6 -18V-4" transform={`rotate(${stride} -6 -18)`} />
        <path d="M6 -18V-4" transform={`rotate(${-stride} 6 -18)`} />
      </g>
      <g transform="translate(0 -34) scale(0.098) translate(-615 -850)">
        <image href={headImage} width="1280" height="1280" />
        <ellipse cx="516" cy="500" rx="30" ry="25" className="fill-ink" />
        <ellipse cx="728" cy="500" rx="30" ry="25" className="fill-ink" />
      </g>
      {/* Par-dessus la tête : le calque du portrait prolonge la peau sous le col. */}
      <path d="M-13 -35Q0 -27 13 -35L18 -15Q0 -10 -18 -15Z" className="fill-shirt" />
    </g>
  )
}

function Bug({ x, time }: { x: number; time: number }) {
  const wiggle = Math.sin(time * 16) * 3
  return (
    <g transform={`translate(${x} ${GROUND_Y})`} strokeWidth="4" strokeLinecap="round" className="stroke-ink">
      <path d={`M-14 -12L${-22 - wiggle} 0M0 -10L${wiggle} 0M14 -12L${22 - wiggle} 0M-8 -30L-14 -40M8 -30L14 -40`} />
      <ellipse cy="-19" rx="20" ry="14" className="fill-skin" />
      <path d="M0 -33V-5" />
    </g>
  )
}

type RunnerSceneProps = {
  game: Game
  level: Level
}

/** Dessin d'une partie du mini-jeu. Purement visuel : `RunnerGame` annonce l'état de la partie en texte. */
export function RunnerScene({ game, level }: RunnerSceneProps) {
  const cameraX = game.x - PLAYER_SCREEN_X
  const isOnScreen = (x: number, width = 0) => x + width > cameraX - 60 && x < cameraX + VIEW_WIDTH + 60

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      preserveAspectRatio="xMinYMax slice"
      fill="none"
      className="absolute inset-0 h-full w-full"
    >
      {/* Au loin, des iris comme celui de l'accueil, qui défilent plus lentement. */}
      {[0, 1, 2, 3, 4, 5].map((index) => {
        const radius = index % 2 === 0 ? 150 : 96
        return (
          <g key={index} transform={`translate(${260 + index * 520 - cameraX * 0.3} ${index % 2 === 0 ? 250 : 130})`}>
            <circle r={radius} className="fill-iris-light/70" />
            <circle r={radius * 0.62} strokeWidth="10" className="stroke-iris" />
            <circle r={radius * 0.3} className="fill-iris" />
          </g>
        )
      })}

      <g transform={`translate(${-cameraX} 0)`}>
        {level.platforms.map(({ x, width }) =>
          isOnScreen(x, width) ? (
            <g key={x}>
              <rect x={x} y={GROUND_Y} width={width} height={VIEW_HEIGHT} rx="10" className="fill-ink" />
              <rect x={x} y={GROUND_Y} width={width} height="12" rx="6" className="fill-shirt" />
            </g>
          ) : null,
        )}

        {level.coins.map(({ x, y }, index) =>
          isOnScreen(x) && !game.collected.includes(index) ? (
            <g key={x} transform={`translate(${x} ${y})`}>
              {/* La pièce tourne sur elle-même. */}
              <ellipse
                rx={3 + 12 * Math.abs(Math.cos(game.time * 3 + index))}
                ry="16"
                strokeWidth="4"
                className="fill-paper stroke-ink"
              />
            </g>
          ) : null,
        )}

        {level.bugs.map((bug, index) =>
          isOnScreen(bug.x) && !game.squashed.includes(index) ? (
            <Bug key={bug.x} x={bugX(bug, game.time)} time={game.time} />
          ) : null,
        )}

        <g transform={`translate(${level.flagX} ${GROUND_Y})`}>
          <path d="M0 0V-150" strokeWidth="7" strokeLinecap="round" className="stroke-ink" />
          <path d="M4 -148L74 -126L4 -100Z" className="fill-shirt" />
        </g>

        <Player game={game} />
      </g>
    </svg>
  )
}
