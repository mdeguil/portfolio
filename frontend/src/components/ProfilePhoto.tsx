import type { ImageAsset } from '../data/portfolio.ts'

type ProfilePhotoProps = {
  name: string
  photo?: ImageAsset
}

const frameClasses =
  'h-28 w-28 shrink-0 rounded-lg border border-outline bg-surface-sunken md:h-40 md:w-40'

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

export function ProfilePhoto({ name, photo }: ProfilePhotoProps) {
  if (photo) {
    return <img src={photo.src} alt={photo.alt} className={`${frameClasses} object-cover`} />
  }

  return (
    <div
      aria-hidden="true"
      className={`${frameClasses} flex items-center justify-center font-mono text-headline-md text-on-surface-muted`}
    >
      {getInitials(name)}
    </div>
  )
}
