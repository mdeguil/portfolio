type ChipProps = {
  label: string
}

/** Étiquette de technologie, en police mono comme un nom de paquet. */
export function Chip({ label }: ChipProps) {
  return (
    <span className="inline-flex items-center rounded-sm bg-surface-sunken px-2 py-1 font-mono text-code-sm text-on-surface-muted">
      {label}
    </span>
  )
}
