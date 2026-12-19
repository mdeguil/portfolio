import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary'

type ButtonLinkProps = {
  href: string
  variant: ButtonVariant
  children: ReactNode
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-on-primary hover:opacity-90 hover:shadow-[0_0_1.5rem_-0.375rem_var(--color-primary)]',
  secondary:
    'border border-outline bg-surface-container text-on-surface hover:border-outline-strong hover:text-primary',
}

export function ButtonLink({ href, variant, children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-11 w-full items-center justify-center rounded-md px-6 py-3 text-label-lg transition duration-150 ease-out focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-safe:active:scale-[0.97] md:w-auto md:py-2.5 ${variantClasses[variant]}`}
    >
      {children}
    </a>
  )
}
