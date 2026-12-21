type IconProps = { className?: string }

/** Curseur de menu en triangle pixel, pointé vers la droite (grille de 6×8). À afficher à 6×8, 12×16 ou 18×24px. */
export function CursorIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 6 8"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d="M0 0h2v1h1v1h1v1h1v2h-1v1h-1v1h-1v1h-2z" />
    </svg>
  )
}
