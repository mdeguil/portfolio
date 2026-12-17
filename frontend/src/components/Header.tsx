import { useState } from 'react'
import { CloseIcon } from './icons/CloseIcon.tsx'
import { MenuIcon } from './icons/MenuIcon.tsx'

const navLinks = [
  { href: '#a-propos', label: 'À propos' },
  { href: '#projets', label: 'Projets' },
  { href: '#competences', label: 'Compétences' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#contact', label: 'Contact' },
]

type HeaderProps = {
  name: string
}

export function Header({ name }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-outline bg-surface">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-20 md:gap-8 md:px-8">
        <a
          href="#"
          className="text-title-md text-on-surface transition-colors duration-150 ease-out hover:text-primary"
        >
          {name}
        </a>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-label-md text-on-surface-muted transition-colors duration-150 ease-out hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-label={isMenuOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
          aria-expanded={isMenuOpen}
          aria-controls="menu-mobile"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-outline bg-surface-container text-on-surface transition-colors duration-150 ease-out hover:border-outline-strong hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary md:hidden"
        >
          {isMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Navigation mobile"
        hidden={!isMenuOpen}
        className="border-t border-outline bg-surface-container px-5 py-3 md:hidden"
      >
        <ul className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex min-h-11 items-center text-label-lg text-on-surface-muted hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
