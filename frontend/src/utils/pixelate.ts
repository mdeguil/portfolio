/** Niveaux gardés par canal de couleur : moins de nuances, rendu plus « pixel art ». */
const COLOR_LEVELS = 6
/** Contraste renforcé avant la réduction des couleurs : aplats plus francs (cheveux noirs, peau claire). */
const CONTRAST = 1.2
/** En dessous de cette opacité (0-255), le pixel devient transparent : bords nets, sans demi-teinte. */
const ALPHA_THRESHOLD = 110
/** Contour sombre ajouté autour de la silhouette, comme sur un sprite (couleur du token `--color-ink`). */
const OUTLINE: readonly [number, number, number] = [11, 8, 24]

function quantize(value: number) {
  const contrasted = Math.min(255, Math.max(0, (value - 128) * CONTRAST + 128))
  const step = 255 / (COLOR_LEVELS - 1)
  return Math.round(Math.round(contrasted / step) * step)
}

/**
 * Transforme une image en sprite de `size`×`size` pixels dans `canvas` : recadrage carré au centre, réduction,
 * couleurs limitées, transparence franche et contour sombre. À afficher agrandi avec `image-rendering: pixelated`.
 * Renvoie `false` si le sprite ne peut pas être dessiné : canvas 2D indisponible, ou image d'un autre domaine
 * dont le navigateur interdit la lecture des pixels.
 */
export function drawPixelSprite(canvas: HTMLCanvasElement, image: HTMLImageElement, size: number) {
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return false

  canvas.width = size
  canvas.height = size
  context.imageSmoothingEnabled = true
  context.imageSmoothingQuality = 'high'
  context.clearRect(0, 0, size, size)
  // Carré central de l'image : un portrait qui n'est pas carré n'est pas déformé.
  const side = Math.min(image.naturalWidth, image.naturalHeight)
  // Image sans dimensions (SVG sans taille propre) : rien à dessiner, l'illustration reste affichée.
  if (side === 0) return false
  const sourceX = (image.naturalWidth - side) / 2
  const sourceY = (image.naturalHeight - side) / 2
  context.drawImage(image, sourceX, sourceY, side, side, 0, 0, size, size)

  let frame: ImageData
  try {
    frame = context.getImageData(0, 0, size, size)
  } catch {
    return false
  }
  const { data } = frame
  const isOpaque = new Uint8Array(size * size)

  for (let index = 0; index < size * size; index++) {
    const offset = index * 4
    if ((data[offset + 3] ?? 0) < ALPHA_THRESHOLD) {
      data[offset + 3] = 0
      continue
    }
    isOpaque[index] = 1
    data[offset] = quantize(data[offset] ?? 0)
    data[offset + 1] = quantize(data[offset + 1] ?? 0)
    data[offset + 2] = quantize(data[offset + 2] ?? 0)
    data[offset + 3] = 255
  }

  // Contour : tout pixel transparent qui touche la silhouette (haut, bas, gauche, droite).
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const index = y * size + x
      if (isOpaque[index]) continue
      const touches =
        (x > 0 && isOpaque[index - 1]) ||
        (x < size - 1 && isOpaque[index + 1]) ||
        (y > 0 && isOpaque[index - size]) ||
        (y < size - 1 && isOpaque[index + size])
      if (!touches) continue
      const offset = index * 4
      data[offset] = OUTLINE[0]
      data[offset + 1] = OUTLINE[1]
      data[offset + 2] = OUTLINE[2]
      data[offset + 3] = 255
    }
  }

  context.putImageData(frame, 0, 0)
  return true
}
