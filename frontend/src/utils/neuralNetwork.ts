/**
 * Réseau de neurones du haut de page, dessiné dans un canvas : des nœuds qui dérivent, reliés quand ils
 * sont proches, et des signaux qui circulent d'un nœud à l'autre. Le pointeur agit comme un nœud de plus.
 * Purement décoratif : sans animation possible, une seule image fixe est dessinée.
 */

/**
 * `x`, `y` : position de dérive ; `px`, `py` : position affichée, décalée vers le pointeur quand il est proche.
 * Le décalage ne s'accumule pas : quand le pointeur s'éloigne, le nœud reprend sa dérive là où elle en est.
 */
type NetworkNode = { x: number; y: number; px: number; py: number; vx: number; vy: number; radius: number }

/** Signal qui va du nœud `from` au nœud `to` ; `progress` va de 0 à 1. */
type Signal = { from: number; to: number; progress: number; speed: number }

type NetworkColors = { line: string; accent: string }

type Point = { x: number; y: number }

export type NetworkOptions = {
  /** Faux : une image fixe, sans boucle ni signaux. */
  isAnimated: boolean
  /** Lu à chaque image : quand l'agent travaille, les signaux sont plus nombreux. */
  isBusy: () => boolean
}

/** Distance (px) en dessous de laquelle deux nœuds sont reliés. */
const LINK_DISTANCE = 170
/** Distance (px) à laquelle le pointeur attire et relie les nœuds. */
const POINTER_DISTANCE = 200
/** Décalage maximal (px) d'un nœud vers le pointeur, atteint tout près de lui. */
const POINTER_PULL = 28
/** Vitesse (par seconde) à laquelle la position affichée rejoint sa cible. */
const POINTER_EASE = 10
/** Surface (px²) occupée par un nœud : fixe la densité du réseau. */
const AREA_PER_NODE = 10000
const MIN_NODES = 18
const MAX_NODES = 90
/** Signaux lancés par seconde, au repos et pendant que l'agent travaille. */
const SIGNALS_PER_SECOND = { idle: 2.5, busy: 16 } as const
const MAX_SIGNALS = 40
/** Chance qu'un signal arrivé reparte vers un voisin : les signaux se propagent dans le réseau. */
const RELAY_CHANCE = 0.55

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function createNode(width: number, height: number): NetworkNode {
  const angle = Math.random() * Math.PI * 2
  const speed = 6 + Math.random() * 10
  const x = Math.random() * width
  const y = Math.random() * height
  return {
    x,
    y,
    px: x,
    py: y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: 1.2 + Math.random() * 1.2,
  }
}

/** Couleurs lues dans les tokens du thème, pour suivre le mode clair ou sombre. */
function readColors(element: Element): NetworkColors {
  const style = getComputedStyle(element)
  return {
    line: style.getPropertyValue('--color-outline-strong').trim() || '#b4bac4',
    accent: style.getPropertyValue('--color-primary').trim() || '#bf1f66',
  }
}

function distance(ax: number, ay: number, bx: number, by: number) {
  return Math.hypot(ax - bx, ay - by)
}

/** Lance le réseau dans `canvas` et renvoie la fonction qui l'arrête (écouteurs et boucle compris). */
export function startNeuralNetwork(
  canvas: HTMLCanvasElement,
  context: CanvasRenderingContext2D,
  { isAnimated, isBusy }: NetworkOptions,
) {
  let width = 0
  let height = 0
  let nodes: NetworkNode[] = []
  let signals: Signal[] = []
  let colors = readColors(canvas)
  // Dernière position du pointeur dans la fenêtre ; convertie dans le repère du canvas à chaque image,
  // pour rester juste après un défilement sans mouvement de la souris.
  let pointerClient: Point | null = null
  let pointer: Point | null = null
  let frame = 0
  let lastTime = 0
  let signalBudget = 0
  let isOnScreen = true

  /** Nouvelle taille : les nœuds existants sont remis à l'échelle, seuls les manquants sont créés. */
  function resize() {
    const rect = canvas.getBoundingClientRect()
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    const scaleX = width > 0 ? rect.width / width : 1
    const scaleY = height > 0 ? rect.height / height : 1
    width = rect.width
    height = rect.height
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    context.setTransform(ratio, 0, 0, ratio, 0, 0)

    for (const node of nodes) {
      node.x *= scaleX
      node.y *= scaleY
      node.px = node.x
      node.py = node.y
    }
    const count = Math.round(clamp((width * height) / AREA_PER_NODE, MIN_NODES, MAX_NODES))
    if (nodes.length > count) {
      nodes = nodes.slice(0, count)
      signals = signals.filter((signal) => signal.from < count && signal.to < count)
    }
    while (nodes.length < count) nodes.push(createNode(width, height))
    draw()
  }

  function neighborsOf(index: number) {
    const node = nodes[index]
    if (!node) return []
    const result: number[] = []
    nodes.forEach((other, otherIndex) => {
      if (otherIndex !== index && distance(node.px, node.py, other.px, other.py) < LINK_DISTANCE) {
        result.push(otherIndex)
      }
    })
    return result
  }

  function launchSignal(from: number) {
    const neighbors = neighborsOf(from)
    const to = neighbors[Math.floor(Math.random() * neighbors.length)]
    if (to === undefined || signals.length >= MAX_SIGNALS) return
    signals.push({ from, to, progress: 0, speed: 0.9 + Math.random() * 0.9 })
  }

  function updatePointer() {
    if (!pointerClient) {
      pointer = null
      return
    }
    const rect = canvas.getBoundingClientRect()
    const x = pointerClient.x - rect.left
    const y = pointerClient.y - rect.top
    pointer = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height ? { x, y } : null
  }

  function update(delta: number) {
    updatePointer()
    for (const node of nodes) {
      // Dérive libre, avec rebond sur les bords.
      node.x += node.vx * delta
      node.y += node.vy * delta
      if (node.x < 0 || node.x > width) node.vx *= -1
      if (node.y < 0 || node.y > height) node.vy *= -1
      node.x = clamp(node.x, 0, width)
      node.y = clamp(node.y, 0, height)

      // Position affichée : tirée vers le pointeur, d'autant plus qu'il est proche. Elle rejoint sa cible
      // en douceur, sans saut quand le pointeur entre dans le réseau ou en sort.
      let targetX = node.x
      let targetY = node.y
      if (pointer) {
        const gap = distance(node.x, node.y, pointer.x, pointer.y)
        if (gap < POINTER_DISTANCE && gap > 1) {
          const pull = Math.min((1 - gap / POINTER_DISTANCE) * POINTER_PULL, gap * 0.5)
          targetX += ((pointer.x - node.x) / gap) * pull
          targetY += ((pointer.y - node.y) / gap) * pull
        }
      }
      const ease = Math.min(1, delta * POINTER_EASE)
      node.px += (targetX - node.px) * ease
      node.py += (targetY - node.py) * ease
    }

    signalBudget += delta * SIGNALS_PER_SECOND[isBusy() ? 'busy' : 'idle']
    while (signalBudget >= 1) {
      signalBudget -= 1
      launchSignal(Math.floor(Math.random() * nodes.length))
    }

    const arrived: number[] = []
    signals = signals.filter((signal) => {
      const from = nodes[signal.from]
      const to = nodes[signal.to]
      // Lien rompu (nœuds trop éloignés) : le signal s'éteint.
      if (!from || !to || distance(from.px, from.py, to.px, to.py) > LINK_DISTANCE * 1.3) return false
      signal.progress += signal.speed * delta
      if (signal.progress < 1) return true
      arrived.push(signal.to)
      return false
    })
    for (const index of arrived) {
      if (Math.random() < RELAY_CHANCE) launchSignal(index)
    }
  }

  function draw() {
    context.clearRect(0, 0, width, height)
    context.lineWidth = 1

    context.strokeStyle = colors.line
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i]
      if (!a) continue
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j]
        if (!b) continue
        const gap = distance(a.px, a.py, b.px, b.py)
        if (gap >= LINK_DISTANCE) continue
        context.globalAlpha = (1 - gap / LINK_DISTANCE) * 0.9
        context.beginPath()
        context.moveTo(a.px, a.py)
        context.lineTo(b.px, b.py)
        context.stroke()
      }
    }

    // Liens vers le pointeur, dans la couleur d'accent.
    if (pointer) {
      context.strokeStyle = colors.accent
      for (const node of nodes) {
        const gap = distance(node.px, node.py, pointer.x, pointer.y)
        if (gap >= POINTER_DISTANCE) continue
        context.globalAlpha = (1 - gap / POINTER_DISTANCE) * 0.5
        context.beginPath()
        context.moveTo(node.px, node.py)
        context.lineTo(pointer.x, pointer.y)
        context.stroke()
      }
    }

    context.globalAlpha = 1
    for (const node of nodes) {
      const isNearPointer = pointer !== null && distance(node.px, node.py, pointer.x, pointer.y) < POINTER_DISTANCE
      context.fillStyle = isNearPointer ? colors.accent : colors.line
      context.beginPath()
      context.arc(node.px, node.py, node.radius, 0, Math.PI * 2)
      context.fill()
    }

    // Signaux : un point d'accent et sa traînée.
    context.fillStyle = colors.accent
    for (const signal of signals) {
      const from = nodes[signal.from]
      const to = nodes[signal.to]
      if (!from || !to) continue
      for (let trail = 0; trail < 4; trail += 1) {
        const progress = signal.progress - trail * 0.06
        if (progress < 0) break
        context.globalAlpha = 0.9 - trail * 0.22
        context.beginPath()
        context.arc(
          from.px + (to.px - from.px) * progress,
          from.py + (to.py - from.py) * progress,
          2.4 - trail * 0.45,
          0,
          Math.PI * 2,
        )
        context.fill()
      }
    }
    context.globalAlpha = 1
  }

  function tick(time: number) {
    // Écart borné : au retour d'un onglet en arrière-plan, le réseau ne fait pas de bond.
    const delta = Math.min((time - lastTime) / 1000, 0.05)
    lastTime = time
    update(delta)
    draw()
    frame = window.requestAnimationFrame(tick)
  }

  function start() {
    if (!isAnimated || frame !== 0 || !isOnScreen || document.hidden) return
    lastTime = performance.now()
    frame = window.requestAnimationFrame(tick)
  }

  function stop() {
    window.cancelAnimationFrame(frame)
    frame = 0
  }

  // Le gestionnaire ne fait que noter la position : le calcul a lieu une fois par image, dans `update`.
  function onPointerMove(event: PointerEvent) {
    pointerClient = { x: event.clientX, y: event.clientY }
  }

  function onPointerLeave() {
    pointerClient = null
  }

  function onVisibilityChange() {
    if (document.hidden) stop()
    else start()
  }

  function onColorSchemeChange() {
    colors = readColors(canvas)
    if (frame === 0) draw()
  }

  resize()

  const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize)
  resizeObserver?.observe(canvas)

  // Hors de l'écran, la boucle s'arrête.
  const intersectionObserver =
    typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
          isOnScreen = entry?.isIntersecting ?? true
          if (isOnScreen) start()
          else stop()
        })
  intersectionObserver?.observe(canvas)

  const colorScheme = window.matchMedia?.('(prefers-color-scheme: dark)')
  colorScheme?.addEventListener('change', onColorSchemeChange)

  if (isAnimated) {
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', onVisibilityChange)
    start()
  }

  return () => {
    stop()
    resizeObserver?.disconnect()
    intersectionObserver?.disconnect()
    colorScheme?.removeEventListener('change', onColorSchemeChange)
    window.removeEventListener('pointermove', onPointerMove)
    document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    document.removeEventListener('visibilitychange', onVisibilityChange)
  }
}
