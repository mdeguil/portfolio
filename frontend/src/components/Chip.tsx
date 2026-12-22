type ChipProps = {
  label: string
}

export function Chip({ label }: ChipProps) {
  return (
    <span className="inline-flex items-center rounded-md bg-surface-chip px-2.5 py-1 text-label-sm text-on-surface-chip">
      {label}
    </span>
  )
}
