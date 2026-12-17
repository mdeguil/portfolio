type ChipSize = 'sm' | 'md'

type ChipProps = {
  label: string
  size: ChipSize
}

const sizeClasses: Record<ChipSize, string> = {
  sm: 'px-2.5 py-1 text-label-sm',
  md: 'px-3 py-1.5 text-label-md',
}

export function Chip({ label, size }: ChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-outline bg-surface-chip text-on-surface-chip ${sizeClasses[size]}`}
    >
      {label}
    </span>
  )
}
