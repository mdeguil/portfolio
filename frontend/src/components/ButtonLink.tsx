import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary'

type ButtonLinkProps = {
  href: string
  variant: ButtonVariant
  children: ReactNode
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-shirt',
  secondary: 'text-on-surface hover:bg-primary hover:text-on-primary',
}

export function ButtonLink({ href, variant, children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-md border-2 border-primary px-5 py-2.5 text-label-lg transition duration-150 ease-out motion-safe:active:scale-[0.97] md:px-6 ${variantClasses[variant]}`}
    >
      {children}
    </a>
  )
}
