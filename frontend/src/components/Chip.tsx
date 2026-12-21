type ChipProps = {
  label: string
}

/** Étiquette de technologie : case sombre à bordure pixel discrète. */
export function Chip({ label }: ChipProps) {
  return (
    <span className="inline-flex items-center bg-surface-slot px-2 py-0.5 text-label-md text-on-surface-muted pixel-border [--pixel-border:var(--color-outline)]">
      {label}
    </span>
  )
}
