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

type LinkState = 'active' | 'idle'

// Trait d'accent sous le lien : plein pour la section en cours, à moitié au survol. Il glisse d'un lien
// à l'autre en se repliant et en se dépliant.
const desktopLinkClasses: Record<LinkState, string> = {
  active: 'text-on-surface after:scale-x-100',
  idle: 'text-on-surface-muted after:scale-x-0 hover:text-on-surface hover:after:scale-x-50',
}

const mobileLinkClasses: Record<LinkState, string> = {
  active: 'text-primary',
  idle: 'text-on-surface',
}

type HeaderProps = {
  name: string
}

export function Header({ name }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)
  const stateOf = (href: string): LinkState => (activeId === href.slice(1) ? 'active' : 'idle')

  return (
    <header className="sticky top-0 z-40 border-b border-outline bg-surface/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <a href="#" className="flex items-center gap-2.5 font-mono text-code-md font-semibold text-on-surface">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary motion-safe:animate-pulse-dot" />
          {name}
        </a>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={stateOf(link.href) === 'active' ? 'location' : undefined}
                  className={`relative inline-flex min-h-9 items-center rounded-sm px-3 font-mono text-code-md transition-colors duration-150 ease-out after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-center after:bg-primary motion-safe:after:transition-transform motion-safe:after:duration-300 motion-safe:after:ease-out ${desktopLinkClasses[stateOf(link.href)]}`}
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
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-outline bg-surface-panel text-on-surface transition-colors duration-150 ease-out hover:border-outline-strong md:hidden"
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
        <ul className="flex flex-col">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={stateOf(link.href) === 'active' ? 'location' : undefined}
                className={`flex min-h-11 items-center gap-3 font-mono text-code-md ${mobileLinkClasses[stateOf(link.href)]}`}
              >
                <span aria-hidden="true" className="text-primary">
                  ›
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Progression de la lecture, sur la bordure basse de l'en-tête. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-primary print:hidden motion-safe:animate-scroll-progress"
      />
    </header>
  )
}
