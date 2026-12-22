type ChipProps = {
  label: string
}

export function Chip({ label }: ChipProps) {
  return (
    <span className="inline-flex items-center rounded-sm bg-surface-container px-2 py-0.5 text-label-sm">{label}</span>
  )
}
