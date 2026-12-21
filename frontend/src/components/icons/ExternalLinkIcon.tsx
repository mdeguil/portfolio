type IconProps = { className?: string }

const diagonal = [0, 1, 2, 3, 4]

/** Flèche « nouvel onglet » en pixels (grille de 12). À afficher à 12, 24 ou 36px. */
export function ExternalLinkIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="1" y="3" width="4" height="1" />
      <rect x="1" y="3" width="1" height="8" />
      <rect x="1" y="10" width="8" height="1" />
      <rect x="8" y="7" width="1" height="4" />
      <rect x="6" y="1" width="5" height="1" />
      <rect x="10" y="1" width="1" height="5" />
      {diagonal.map((step) => (
        <rect key={step} x={9 - step} y={2 + step} width="1" height="1" />
      ))}
    </svg>
  )
}
