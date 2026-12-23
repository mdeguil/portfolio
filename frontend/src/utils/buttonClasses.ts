export type ButtonVariant = 'primary' | 'secondary'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'border-primary bg-primary text-on-primary hover:border-on-surface-muted hover:bg-on-surface-muted',
  secondary: 'border-outline-strong text-on-surface hover:bg-primary hover:text-on-primary',
}

/** Apparence commune aux boutons et aux liens présentés comme des boutons. */
export function buttonClasses(variant: ButtonVariant) {
  return `inline-flex min-h-12 items-center justify-center rounded-md border px-5 py-2.5 text-label-lg transition-colors duration-150 ease-out md:px-6 ${variantClasses[variant]}`
}
