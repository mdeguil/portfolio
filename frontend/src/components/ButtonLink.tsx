import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary'

type ButtonLinkProps = {
  href: string
  variant: ButtonVariant
  children: ReactNode
  /** Ouvre le lien dans un nouvel onglet (site externe). */
  isExternal?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary hover:brightness-110',
  secondary: 'border border-outline bg-surface-panel text-on-surface hover:border-outline-strong',
}

export function ButtonLink({ href, variant, children, isExternal = false }: ButtonLinkProps) {
  return (
    <a
      href={href}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-label-lg transition duration-150 ease-out motion-safe:active:scale-[0.98] ${variantClasses[variant]}`}
    >
      {children}
    </a>
  )
}
