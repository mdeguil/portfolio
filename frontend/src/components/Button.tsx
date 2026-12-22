import type { ReactNode } from 'react'
import { type ButtonVariant, buttonClasses } from '../utils/buttonClasses.ts'

type ButtonProps = {
  onClick: () => void
  variant: ButtonVariant
  children: ReactNode
}

export function Button({ onClick, variant, children }: ButtonProps) {
  return (
    <button type="button" onClick={onClick} className={`cursor-pointer ${buttonClasses(variant)}`}>
      {children}
    </button>
  )
}
