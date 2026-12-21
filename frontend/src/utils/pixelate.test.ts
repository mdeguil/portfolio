import { drawPixelSprite } from './pixelate.ts'

/** Image de 3×3 pixels (RGBA) : centre opaque, un coin presque transparent, le reste vide. */
function makeFrame() {
  const data = new Uint8ClampedArray(3 * 3 * 4)
  data.set([100, 30, 200, 255], 4 * 4) // centre
  data.set([250, 250, 250, 50], 0) // coin haut gauche, sous le seuil d'opacité
  return { data, width: 3, height: 3 }
}

function fakeCanvas(frame: ReturnType<typeof makeFrame>) {
  const context = {
    imageSmoothingEnabled: false,
    imageSmoothingQuality: 'low',
    clearRect: vi.fn(),
    drawImage: vi.fn(),
    getImageData: vi.fn(() => frame),
    putImageData: vi.fn(),
  }
  const canvas = document.createElement('canvas')
  canvas.getContext = vi.fn(() => context) as unknown as typeof canvas.getContext
  return { canvas, context }
}

function imageOfSize(width: number, height: number) {
  const image = new Image()
  Object.defineProperty(image, 'naturalWidth', { value: width })
  Object.defineProperty(image, 'naturalHeight', { value: height })
  return image
}

const pixel = (data: Uint8ClampedArray, index: number) => Array.from(data.slice(index * 4, index * 4 + 4))

describe('drawPixelSprite', () => {
  it('renvoie false sans canvas 2D', () => {
    const canvas = document.createElement('canvas')
    expect(drawPixelSprite(canvas, new Image(), 3)).toBe(false)
  })

  it('réduit l’image, limite ses couleurs et entoure la silhouette d’un contour sombre', () => {
    const frame = makeFrame()
    const { canvas, context } = fakeCanvas(frame)
    const image = imageOfSize(30, 30)

    expect(drawPixelSprite(canvas, image, 3)).toBe(true)
    expect(canvas.width).toBe(3)
    expect(context.drawImage).toHaveBeenCalledWith(image, 0, 0, 30, 30, 0, 0, 3, 3)
    expect(context.putImageData).toHaveBeenCalledWith(frame, 0, 0)

    // Centre : contraste renforcé puis 6 niveaux par canal.
    expect(pixel(frame.data, 4)).toEqual([102, 0, 204, 255])
    // Voisins directs du centre : contour couleur encre.
    for (const index of [1, 3, 5, 7]) expect(pixel(frame.data, index)).toEqual([11, 8, 24, 255])
    // Coins : en diagonale, sans contour ; celui sous le seuil devient transparent.
    for (const index of [0, 2, 6, 8]) expect(frame.data[index * 4 + 3]).toBe(0)
  })

  it('recadre au centre un portrait qui n’est pas carré, sans le déformer', () => {
    const { canvas, context } = fakeCanvas(makeFrame())
    const image = imageOfSize(40, 100)
    drawPixelSprite(canvas, image, 3)
    expect(context.drawImage).toHaveBeenCalledWith(image, 0, 30, 40, 40, 0, 0, 3, 3)
  })

  it('renvoie false quand le navigateur interdit de lire les pixels (image d’un autre domaine)', () => {
    const { canvas, context } = fakeCanvas(makeFrame())
    context.getImageData.mockImplementation(() => {
      throw new DOMException('canvas tainted', 'SecurityError')
    })
    expect(drawPixelSprite(canvas, imageOfSize(30, 30), 3)).toBe(false)
    expect(context.putImageData).not.toHaveBeenCalled()
  })

  it('renvoie false pour une image sans dimensions, plutôt qu’un sprite vide', () => {
    const { canvas, context } = fakeCanvas(makeFrame())
    expect(drawPixelSprite(canvas, imageOfSize(0, 0), 3)).toBe(false)
    expect(context.drawImage).not.toHaveBeenCalled()
  })
})
