import type { ImageAsset } from '../data/portfolio.ts'

type ProfilePhotoProps = {
  name: string
  photo?: ImageAsset
}

const sizeClasses = 'h-24 w-24 shrink-0 rounded-full border border-outline bg-surface-container md:h-40 md:w-40'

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
    return <img src={photo.src} alt={photo.alt} className={`${sizeClasses} object-cover`} />
  }

  return (
    <div
      aria-hidden="true"
      className={`${sizeClasses} flex items-center justify-center text-headline-md text-on-surface-muted md:text-headline-lg`}
    >
      {getInitials(name)}
    </div>
  )
}
