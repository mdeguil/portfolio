import { type Game, GROUND_Y, level, parseLevel, requestJump, startGame, STEP_SECONDS, stepGame } from './runner.ts'

/** Joue jusqu'à la fin de la partie. `wantsJump` décide à chaque pas. */
function play(currentLevel: typeof level, wantsJump: (game: Game) => boolean) {
  let game = startGame()
  while (game.status === 'playing' && game.time < 60) {
    game = stepGame(wantsJump(game) ? requestJump(game) : game, currentLevel, STEP_SECONDS)
  }
  return game
}

describe('parseLevel', () => {
  it('place plateformes, pièces, bugs et drapeau d’après le dessin', () => {
    expect(parseLevel(['  o  ', 'o b F', '## ##'])).toEqual({
      platforms: [
        { x: 0, width: 160 },
        { x: 240, width: 160 },
      ],
      coins: [
        { x: 40, y: GROUND_Y - 44 },
        { x: 200, y: GROUND_Y - 170 },
      ],
      bugs: [{ x: 200, y: GROUND_Y }],
      flagX: 360,
    })
  })
})

describe('stepGame', () => {
  it('gagne en atteignant le drapeau et ramasse les pièces du chemin', () => {
    const flat = parseLevel(['', '   o   F', '##########'])
    const game = play(flat, () => false)
    expect(game).toMatchObject({ status: 'won', hearts: 3, collected: [0] })
  })

  it('ne ramasse une pièce en hauteur qu’en sautant', () => {
    const withHighCoin = parseLevel(['     o', '         F', '##########'])
    expect(play(withHighCoin, () => false).collected).toEqual([])
    expect(play(withHighCoin, (game) => game.x > 340 && game.x < 350).collected).toEqual([0])
  })

  it('retire un cœur au contact d’un bug, une seule fois par choc', () => {
    const withBug = parseLevel(['', '     b    F', '############'])
    expect(play(withBug, () => false)).toMatchObject({ status: 'won', hearts: 2, squashed: [] })
  })

  it('écrase le bug sur lequel on retombe, sans perdre de cœur', () => {
    const withBug = parseLevel(['', '       b      F', '################'])
    // Saut de 0,69 s, soit environ 220 unités : partir 210 avant le bug fait retomber dessus.
    const game = play(withBug, ({ x }) => x > 600 - 215 && x < 600 - 205)
    expect(game).toMatchObject({ status: 'won', hearts: 3, squashed: [0] })
  })

  it('repart sur la plateforme suivante après une chute, avec un cœur en moins', () => {
    const withGap = parseLevel(['', '          F', '####   ######'])
    expect(play(withGap, () => false)).toMatchObject({ status: 'won', hearts: 2 })
  })

  it('ne saute pas de plateforme quand la chute se finit sous la suivante', () => {
    const withGap = parseLevel(['', '                    F', '####  ####  ##########'])
    // Chute commencée tout près de la deuxième plateforme (de 480 à 800) et terminée dessous.
    let game: Game = { ...startGame(), x: 490, y: GROUND_Y + 100, velocityY: 900, canJumpUntil: -1 }
    while (game.hearts === 3) game = stepGame(game, withGap, STEP_SECONDS)
    expect(game.x).toBeLessThan(600)
  })

  it('termine la partie au troisième cœur perdu', () => {
    const withGaps = parseLevel(['', '                        F', '###   ###   ###   ########'])
    expect(play(withGaps, () => false)).toMatchObject({ status: 'lost', hearts: 0 })
  })

  it('ne bouge plus une fois la partie finie', () => {
    const lost: Game = { ...startGame(), status: 'lost' }
    expect(stepGame(lost, level, STEP_SECONDS)).toBe(lost)
  })

  it('garde un saut demandé juste avant l’atterrissage', () => {
    const flat = parseLevel(['', '         F', '##########'])
    const falling: Game = { ...startGame(), y: GROUND_Y - 30, velocityY: 500, canJumpUntil: -1 }
    let game = requestJump(falling)
    for (let step = 0; step < 16; step++) game = stepGame(game, flat, STEP_SECONDS)
    expect(game.velocityY).toBeLessThan(0)
  })
})

describe('niveau du site', () => {
  it('peut être terminé sans perdre de cœur en sautant devant chaque trou et chaque bug', () => {
    const game = play(level, ({ x, squashed }) => {
      const nextGap = level.platforms.map((platform) => platform.x + platform.width).find((end) => end > x)
      const nextBug = level.bugs.find((bug, index) => !squashed.includes(index) && bug.x > x)
      return (nextGap !== undefined && nextGap - x < 40) || (nextBug !== undefined && nextBug.x - x < 120)
    })
    expect(game).toMatchObject({ status: 'won', hearts: 3 })
  })

  it('ne se gagne pas en martelant la touche (au moins trois appuis par seconde)', () => {
    for (const interval of [0, 0.09, 0.12, 0.2, 0.3]) {
      let next = 0
      const game = play(level, ({ time }) => {
        if (time < next) return false
        next = time + interval
        return true
      })
      expect(game.status, `un appui toutes les ${interval} s`).toBe('lost')
    }
  })

  it('est perdu si on ne saute jamais', () => {
    expect(play(level, () => false).status).toBe('lost')
  })
})
