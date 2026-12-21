type IconProps = { className?: string }

const steps = [0, 1, 2, 3, 4, 5, 6]

/** Icône pixel (grille de 12) : à afficher à 24px pour des pixels nets. */
export function CloseIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {steps.map((step) => (
        <rect key={`a${step}`} x={2 + step} y={2 + step} width="2" height="2" />
      ))}
      {steps.map((step) => (
        <rect key={`b${step}`} x={8 - step} y={2 + step} width="2" height="2" />
      ))}
    </svg>
  )
}
