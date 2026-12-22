import { useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection.ts'
import { CloseIcon } from './icons/CloseIcon.tsx'
import { MenuIcon } from './icons/MenuIcon.tsx'

const navLinks = [
  { href: '#a-propos', label: 'À propos' },
  { href: '#passions', label: 'Passions' },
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
  // En haut de page, aucune section n'est en cours : l'en-tête se fond dans le vert de l'accueil.
  const isOverHero = activeId === null

  return (
    <header
      // Opacité à peine inférieure à 1 : quand un élément tout à fait opaque recouvre le haut du fond WebGL
      // de l'accueil, Chromium ne peint plus le bas de ce fond (visible avec « réduire les animations »).
      className={`sticky top-0 z-40 opacity-[0.999] transition-colors duration-300 ease-out ${isOverHero ? 'tone-iris' : 'bg-surface'} ${isMenuOpen ? '' : 'motion-safe:animate-header-fill'}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-20 md:gap-8 md:px-8">
        <a
          href="#"
          // Le nom est déjà écrit en grand juste en dessous quand on est en haut de page.
          className={`text-title-md text-on-surface transition duration-300 ease-out hover:text-primary focus-visible:opacity-100 ${isOverHero ? 'opacity-0' : 'opacity-100'}`}
        >
          {name}
        </a>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-5 lg:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={activeId === link.href.slice(1) ? 'location' : undefined}
                  className={`relative text-label-md transition-colors duration-150 ease-out after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:bg-primary motion-safe:after:transition-transform motion-safe:after:duration-300 motion-safe:after:ease-out ${linkStateClasses[activeId === link.href.slice(1) ? 'active' : 'idle']} ${underlineStateClasses[activeId === link.href.slice(1) ? 'active' : 'idle']}`}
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
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-outline bg-surface-container text-on-surface transition-colors duration-150 ease-out hover:border-outline-strong hover:text-primary md:hidden"
        >
          {isMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Navigation mobile"
        hidden={!isMenuOpen}
        className="bg-surface-container px-5 py-3 md:hidden"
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

      {/* Progression de la lecture, au bas de l'en-tête. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary print:hidden motion-safe:animate-scroll-progress"
      />
    </header>
  )
}
