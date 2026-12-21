import type { ReactNode } from 'react'
import { playSound } from '../utils/sound.ts'

type ButtonVariant = 'primary' | 'secondary'

type ButtonLinkProps = {
  href: string
  variant: ButtonVariant
  children: ReactNode
  /** Ouvre le lien dans un nouvel onglet (site externe). */
  isExternal?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary [--pixel-bevel:var(--color-primary-shade)] hover:brightness-110',
  secondary:
    'bg-surface-panel text-on-surface [--pixel-bevel:var(--color-ink)] hover:text-primary',
}

/** Lien en forme de bouton pixel : biseau en bas, qui s'enfonce quand on appuie. */
export function ButtonLink({ href, variant, children, isExternal = false }: ButtonLinkProps) {
  return (
    <a
      href={href}
      onClick={() => playSound('confirm')}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex min-h-12 items-center justify-center gap-2 px-6 pt-3 pb-4 font-display text-label-lg font-semibold pixel-button transition-[filter,color] duration-100 active:translate-y-1 active:[--pixel-bevel:transparent] ${variantClasses[variant]}`}
    >
      {children}
    </a>
  )
}
