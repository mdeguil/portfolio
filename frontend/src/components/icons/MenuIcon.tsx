type IconProps = { className?: string }

/** Icône pixel (grille de 12) : à afficher à 24px pour des pixels nets. */
export function MenuIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="1" y="2" width="10" height="2" />
      <rect x="1" y="5" width="10" height="2" />
      <rect x="1" y="8" width="10" height="2" />
    </svg>
  )
}
