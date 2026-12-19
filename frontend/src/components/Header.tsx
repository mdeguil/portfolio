import { useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection.ts'
import { CloseIcon } from './icons/CloseIcon.tsx'
import { MenuIcon } from './icons/MenuIcon.tsx'

const navLinks = [
  { href: '#a-propos', label: 'À propos' },
  { href: '#projets', label: 'Projets' },
  { href: '#competences', label: 'Compétences' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#contact', label: 'Contact' },
]

const sectionIds = navLinks.map((link) => link.href.slice(1))

const linkStateClasses = {
  active: 'text-primary',
  idle: 'text-on-surface-muted hover:text-primary',
} as const

// Soulignement cyan qui se déroule depuis la gauche (navigation desktop).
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
    <header className="sticky top-0 z-40 border-b border-outline bg-surface">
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
                  aria-current={activeId === link.href.slice(1) ? 'location' : undefined}
                  className={`relative text-label-md transition-colors duration-150 ease-out after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-left after:bg-primary motion-safe:after:transition-transform motion-safe:after:duration-300 motion-safe:after:ease-out ${linkStateClasses[activeId === link.href.slice(1) ? 'active' : 'idle']} ${underlineStateClasses[activeId === link.href.slice(1) ? 'active' : 'idle']}`}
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
                aria-current={activeId === link.href.slice(1) ? 'location' : undefined}
                className={`flex min-h-11 items-center text-label-lg ${linkStateClasses[activeId === link.href.slice(1) ? 'active' : 'idle']}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Progression de la lecture, sur la bordure basse de l'en-tête. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-primary print:hidden motion-safe:animate-scroll-progress"
      />
    </header>
  )
}
