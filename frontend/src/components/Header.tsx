import { useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection.ts'
import { CloseIcon } from './icons/CloseIcon.tsx'
import { MenuIcon } from './icons/MenuIcon.tsx'

const navLinks = [
  { href: '#projets', label: 'Projets' },
  { href: '#methode', label: 'Méthode' },
  { href: '#competences', label: 'Compétences' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#contact', label: 'Contact' },
]

const sectionIds = navLinks.map((link) => link.href.slice(1))

const linkStateClasses = {
  active: 'text-on-surface',
  idle: 'text-on-surface-muted hover:text-on-surface',
} as const

// Soulignement qui se déroule depuis la gauche (navigation desktop).
const underlineStateClasses = {
  active: 'after:scale-x-100',
  idle: 'after:scale-x-0 hover:after:scale-x-100',
} as const

type HeaderProps = {
  name: string
}

export function Header({ name }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)

  return (
    <header className="sticky top-0 z-40 border-b border-outline tone-brand">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:gap-8 md:px-8">
        <a href="#" className="text-title-md">
          {name}
        </a>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-5 lg:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={activeId === link.href.slice(1) ? 'location' : undefined}
                  className={`relative inline-flex min-h-11 items-center text-label-md transition-colors duration-150 ease-out after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:origin-left after:bg-primary motion-safe:after:transition-transform motion-safe:after:duration-300 motion-safe:after:ease-out ${linkStateClasses[activeId === link.href.slice(1) ? 'active' : 'idle']} ${underlineStateClasses[activeId === link.href.slice(1) ? 'active' : 'idle']}`}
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
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-outline-strong transition-colors duration-150 ease-out hover:bg-surface-container md:hidden"
        >
          {isMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Navigation mobile"
        hidden={!isMenuOpen}
        className="border-t border-outline px-5 py-3 md:hidden"
      >
        <ul className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={activeId === link.href.slice(1) ? 'location' : undefined}
                className={`flex min-h-11 items-center text-label-lg ${linkStateClasses[activeId === link.href.slice(1) ? 'active' : 'idle']}`}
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
