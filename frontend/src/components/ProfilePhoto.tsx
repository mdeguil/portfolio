import { useEffect, useRef, useState } from 'react'
import type { ImageAsset } from '../data/portfolio.ts'
import { drawPixelSprite } from '../utils/pixelate.ts'
import { playSound } from '../utils/sound.ts'

/** Côté du sprite en pixels : affiché à 3× en mobile (180px) et 4× en desktop (240px), multiples entiers pour rester net. */
const SPRITE_SIZE = 60

type PortraitStyle = 'sprite' | 'illustration'

const styleOptions: { value: PortraitStyle; label: string }[] = [
  { value: 'sprite', label: 'Pixel' },
  { value: 'illustration', label: 'Illustration' },
]

const frameClasses =
  'relative h-45 w-45 shrink-0 bg-dusk-2 pixel-panel md:h-60 md:w-60'

// Fondu par paliers entre le sprite et l'illustration.
const layerClasses = 'absolute inset-0 h-full w-full motion-safe:transition-opacity motion-safe:duration-300 motion-safe:ease-[steps(3,end)]'

const visibilityClasses = {
  shown: 'opacity-100',
  hidden: 'opacity-0',
} as const

const optionClasses = {
  pressed: 'bg-primary text-on-primary',
  idle: 'bg-surface-panel text-on-surface-muted hover:text-on-surface',
} as const

type ProfilePhotoProps = {
  name: string
  photo?: ImageAsset
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

/**
 * Portrait du joueur : la photo est convertie en sprite pixel art dans un canvas, et un sélecteur permet
 * de revenir à l'illustration d'origine. L'image d'origine reste dans la page (texte alternatif).
 * Sans canvas 2D, seule l'illustration est affichée, sans sélecteur. Sans photo : les initiales.
 */
export function ProfilePhoto({ name, photo }: ProfilePhotoProps) {
  const imageRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isSpriteReady, setIsSpriteReady] = useState(false)
  const [style, setStyle] = useState<PortraitStyle>('sprite')

  useEffect(() => {
    const image = imageRef.current
    const canvas = canvasRef.current
    if (!image || !canvas) return

    const draw = () => setIsSpriteReady(drawPixelSprite(canvas, image, SPRITE_SIZE))
    if (image.complete && image.naturalWidth > 0) {
      draw()
      return
    }
    image.addEventListener('load', draw)
    return () => image.removeEventListener('load', draw)
  }, [photo?.src])

  if (!photo) {
    return (
      <div
        aria-hidden="true"
        className={`${frameClasses} flex items-center justify-center font-display text-headline-lg text-on-surface`}
      >
        {getInitials(name)}
      </div>
    )
  }

  const showSprite = isSpriteReady && style === 'sprite'

  return (
    <div className="flex flex-col items-center gap-6">
      <div className={frameClasses}>
        <img
          ref={imageRef}
          src={photo.src}
          alt={photo.alt}
          className={`${layerClasses} object-contain ${visibilityClasses[showSprite ? 'hidden' : 'shown']}`}
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`${layerClasses} rendering-pixelated ${visibilityClasses[showSprite ? 'shown' : 'hidden']}`}
        />
      </div>

      {isSpriteReady && (
        <div role="group" aria-label="Style du portrait" className="flex gap-3">
          {styleOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={style === option.value}
              onClick={() => {
                playSound('select')
                setStyle(option.value)
              }}
              className={`min-h-9 px-3 pt-1.5 pb-2 font-pixel text-pixel-sm uppercase pixel-border transition-colors duration-100 ${optionClasses[style === option.value ? 'pressed' : 'idle']}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
