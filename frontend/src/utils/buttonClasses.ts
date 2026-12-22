export type ButtonVariant = 'primary' | 'secondary'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-shirt hover:text-paper',
  secondary: 'text-on-surface hover:bg-primary hover:text-on-primary',
}

/** Apparence commune aux boutons et aux liens présentés comme des boutons. */
export function buttonClasses(variant: ButtonVariant) {
  return `inline-flex min-h-12 items-center justify-center rounded-md border-2 border-primary px-5 py-2.5 text-label-lg transition duration-150 ease-out motion-safe:active:scale-[0.97] md:px-6 ${variantClasses[variant]}`
}
