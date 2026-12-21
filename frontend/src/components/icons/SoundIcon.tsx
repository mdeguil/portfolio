type SoundIconProps = {
  isOn: boolean
  className?: string
}

/** Haut-parleur pixel (grille de 12), avec des ondes ou une croix. À afficher à 24px. */
export function SoundIcon({ isOn, className }: SoundIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="4" width="2" height="4" />
      <rect x="2" y="3" width="1" height="6" />
      <rect x="3" y="2" width="1" height="8" />
      <rect x="4" y="1" width="2" height="10" />
      {isOn ? (
        <>
          <rect x="7" y="4" width="1" height="4" />
          <rect x="9" y="2" width="1" height="2" />
          <rect x="10" y="4" width="1" height="4" />
          <rect x="9" y="8" width="1" height="2" />
        </>
      ) : (
        <>
          <rect x="7" y="4" width="1" height="1" />
          <rect x="8" y="5" width="2" height="2" />
          <rect x="10" y="4" width="1" height="1" />
          <rect x="7" y="7" width="1" height="1" />
          <rect x="10" y="7" width="1" height="1" />
        </>
      )}
    </svg>
  )
}
