import type { ReactNode } from 'react'
import { type ButtonVariant, buttonClasses } from '../utils/buttonClasses.ts'

type ButtonLinkProps = {
  href: string
  variant: ButtonVariant
  children: ReactNode
}

export function ButtonLink({ href, variant, children }: ButtonLinkProps) {
  return (
    <a href={href} className={buttonClasses(variant)}>
      {children}
    </a>
  )
}
