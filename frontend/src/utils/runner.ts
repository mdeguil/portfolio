/** Règles du mini-jeu de la section Passions, sans affichage. Reprend de FirstGame les pièces et les ennemis à écraser. */

export const VIEW_HEIGHT = 360
export const GROUND_Y = 290
export const MAX_HEARTS = 3
/** Durée d'un pas de simulation : assez court pour ne traverser aucun obstacle. */
export const STEP_SECONDS = 1 / 120

const TILE = 80
const SPEED = 320
const GRAVITY = 2600
const JUMP_SPEED = 900
/** Rebond après avoir écrasé un bug. */
const BOUNCE_SPEED = 620
const PLAYER_HALF_WIDTH = 22
const PLAYER_HEIGHT = 92
const BUG_HALF_WIDTH = 24
const BUG_HEIGHT = 34
const COIN_REACH = 34
/** Un saut demandé juste avant l'atterrissage est gardé pour l'atterrissage. */
const JUMP_BUFFER = 0.13
/** Un saut demandé juste après le bord d'une plateforme est encore accepté. */
const COYOTE_TIME = 0.09
const SAFE_TIME = 1.4

type Point = { x: number; y: number }

export type Level = {
  platforms: { x: number; width: number }[]
  coins: Point[]
  bugs: Point[]
  flagX: number
}

export type Game = {
  status: 'playing' | 'won' | 'lost'
  time: number
  x: number
  /** Hauteur des pieds : `GROUND_Y` au sol, plus petit en l'air. */
  y: number
  velocityY: number
  hearts: number
  /** Instant jusqu'auquel le joueur ne peut pas perdre de cœur. */
  safeUntil: number
  jumpWantedUntil: number
  canJumpUntil: number
  /** Rangs des pièces ramassées et des bugs écrasés dans le niveau. */
  collected: readonly number[]
  squashed: readonly number[]
}

/**
 * Lit un niveau dessiné en texte, une case par caractère :
 * pièces en hauteur (`o`), pièces au sol (`o`) et bugs (`b`), drapeau (`F`), puis le sol (`#`).
 */
export function parseLevel([high = '', low = '', ground = '']: readonly string[]): Level {
  const center = (column: number) => (column + 0.5) * TILE
  const columnsOf = (row: string, symbol: string) =>
    Array.from(row).flatMap((character, column) => (character === symbol ? [column] : []))

  return {
    platforms: Array.from(ground.matchAll(/#+/g), (match) => ({
      x: match.index * TILE,
      width: match[0].length * TILE,
    })),
    coins: [
      ...columnsOf(high, 'o').map((column) => ({ x: center(column), y: GROUND_Y - 170 })),
      ...columnsOf(low, 'o').map((column) => ({ x: center(column), y: GROUND_Y - 44 })),
    ].sort((a, b) => a.x - b.x),
    bugs: columnsOf(low, 'b').map((column) => ({ x: center(column), y: GROUND_Y })),
    flagX: center(low.indexOf('F')),
  }
}

/**
 * Les longueurs de plateformes sont choisies pour qu'un joueur qui martèle la touche retombe dans les trous
 * (rythmes vérifiés par les tests ; un rythme régulier plus lent peut encore passer par chance).
 */
export const level = parseLevel([
  '          o   oo         oo      oo        o   oo       oo         oo      oo         ',
  '    o o   b       o  b        o        b   b        oo         b        o       b F   ',
  '##############  #########  ######  ############  #######  #########  ######  #########',
])

export function startGame(): Game {
  return {
    status: 'playing',
    time: 0,
    x: TILE,
    y: GROUND_Y,
    velocityY: 0,
    hearts: MAX_HEARTS,
    safeUntil: 0,
    jumpWantedUntil: -1,
    canJumpUntil: 0,
    collected: [],
    squashed: [],
  }
}

export function requestJump(game: Game): Game {
  return { ...game, jumpWantedUntil: game.time + JUMP_BUFFER }
}

/** Les bugs vont et viennent autour de leur case. */
export function bugX(bug: Point, time: number) {
  return bug.x + Math.sin(time * 2.4) * 22
}

function hasGround({ platforms }: Level, x: number) {
  return platforms.some((platform) => x + PLAYER_HALF_WIDTH > platform.x && x - PLAYER_HALF_WIDTH < platform.x + platform.width)
}

function loseHeart(game: Game): Game {
  const hearts = game.hearts - 1
  return { ...game, hearts, safeUntil: game.time + SAFE_TIME, status: hearts === 0 ? 'lost' : 'playing' }
}

/** Avance la partie de `seconds` (en pratique, `STEP_SECONDS`). */
export function stepGame(previous: Game, currentLevel: Level, seconds: number): Game {
  if (previous.status !== 'playing') return previous

  const time = previous.time + seconds
  const x = previous.x + SPEED * seconds
  let velocityY = previous.velocityY + GRAVITY * seconds
  let y = previous.y + velocityY * seconds
  let { canJumpUntil, jumpWantedUntil } = previous

  // Atterrissage : seulement en venant d'au-dessus, un joueur tombé dans un trou ne remonte pas sur le bord.
  if (previous.y <= GROUND_Y && y >= GROUND_Y && hasGround(currentLevel, x)) {
    y = GROUND_Y
    velocityY = 0
    canJumpUntil = time + COYOTE_TIME
  }

  if (jumpWantedUntil >= time && canJumpUntil >= time) {
    velocityY = -JUMP_SPEED
    jumpWantedUntil = -1
    canJumpUntil = -1
  }

  const collected = currentLevel.coins.flatMap((coin, index) =>
    !previous.collected.includes(index) &&
    Math.abs(coin.x - x) < COIN_REACH + PLAYER_HALF_WIDTH &&
    coin.y > y - PLAYER_HEIGHT - COIN_REACH &&
    coin.y < y + COIN_REACH / 2
      ? [index]
      : [],
  )

  let game: Game = {
    ...previous,
    time,
    x,
    y,
    velocityY,
    canJumpUntil,
    jumpWantedUntil,
    collected: collected.length > 0 ? [...previous.collected, ...collected] : previous.collected,
  }

  const touched = currentLevel.bugs.findIndex(
    (bug, index) =>
      !game.squashed.includes(index) &&
      Math.abs(bugX(bug, time) - x) < BUG_HALF_WIDTH + PLAYER_HALF_WIDTH &&
      y > GROUND_Y - BUG_HEIGHT,
  )
  if (touched !== -1) {
    if (previous.velocityY > 0 && previous.y < GROUND_Y) {
      game = { ...game, squashed: [...game.squashed, touched], velocityY: -BOUNCE_SPEED, y: GROUND_Y - BUG_HEIGHT }
    } else if (time >= game.safeUntil) {
      game = loseHeart(game)
    }
  }

  // Tombé dans un trou : le joueur repart du début de la plateforme suivante.
  if (y > VIEW_HEIGHT + PLAYER_HEIGHT) {
    const next = currentLevel.platforms.find((platform) => platform.x + platform.width > x)
    game = { ...loseHeart(game), x: (next?.x ?? x) + PLAYER_HALF_WIDTH * 2, y: GROUND_Y - 120, velocityY: 0 }
  }

  if (game.status === 'playing' && x >= currentLevel.flagX) game = { ...game, status: 'won' }
  return game
}
