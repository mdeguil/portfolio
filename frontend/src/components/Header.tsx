import { useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection.ts'
import { useSoundEnabled } from '../hooks/useSoundEnabled.ts'
import { playSound, setSoundEnabled } from '../utils/sound.ts'
import { CloseIcon } from './icons/CloseIcon.tsx'
import { CursorIcon } from './icons/CursorIcon.tsx'
import { MenuIcon } from './icons/MenuIcon.tsx'
import { SoundIcon } from './icons/SoundIcon.tsx'

const navLinks = [
  { href: '#a-propos', label: 'À propos' },
  { href: '#projets', label: 'Projets' },
  { href: '#competences', label: 'Compétences' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#contact', label: 'Contact' },
]

const sectionIds = navLinks.map((link) => link.href.slice(1))

type LinkState = 'active' | 'idle'

const linkStateClasses: Record<LinkState, string> = {
  active: 'text-primary',
  idle: 'text-on-surface-muted hover:text-on-surface',
}

// Curseur de menu devant le lien : fixe sur la section en cours, au survol pour les autres.
const cursorStateClasses: Record<LinkState, string> = {
  active: 'opacity-100 motion-safe:animate-blink',
  idle: 'opacity-0 group-hover:opacity-100',
}

const iconButtonClasses =
  'inline-flex h-11 w-11 items-center justify-center bg-surface-panel text-on-surface pixel-border transition-colors duration-100 hover:text-primary'

type HeaderProps = {
  name: string
}

export function Header({ name }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)
  const isSoundOn = useSoundEnabled()
  const stateOf = (href: string): LinkState => (activeId === href.slice(1) ? 'active' : 'idle')

  return (
    <header className="sticky top-0 z-40 bg-surface shadow-[0_4px_0_0_var(--color-ink)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-20 md:gap-8 md:px-8">
        <a
          href="#"
          className="flex items-center gap-3 font-display text-title-md text-on-surface transition-colors duration-100 hover:text-primary"
        >
          <span
            aria-hidden="true"
            className="bg-accent px-1.5 pt-0.5 pb-1 font-pixel text-pixel-sm text-ink pixel-border"
          >
            J1
          </span>
          {name}
        </a>

        <div className="flex items-center gap-4 md:gap-8">
          <nav aria-label="Navigation principale" className="hidden md:block">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => playSound('select')}
                    aria-current={stateOf(link.href) === 'active' ? 'location' : undefined}
                    className={`group flex items-center gap-1.5 font-display text-label-lg transition-colors duration-100 ${linkStateClasses[stateOf(link.href)]}`}
                  >
                    <CursorIcon
                      className={`h-4 w-3 shrink-0 text-primary ${cursorStateClasses[stateOf(link.href)]}`}
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Effets sonores"
              aria-pressed={isSoundOn}
              title={isSoundOn ? 'Couper les effets sonores' : 'Activer les effets sonores'}
              onClick={() => setSoundEnabled(!isSoundOn)}
              className={iconButtonClasses}
            >
              <SoundIcon isOn={isSoundOn} className="h-6 w-6" />
            </button>

            <button
              type="button"
              aria-label={isMenuOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
              aria-expanded={isMenuOpen}
              aria-controls="menu-mobile"
              onClick={() => {
                playSound('select')
                setIsMenuOpen((open) => !open)
              }}
              className={`${iconButtonClasses} md:hidden`}
            >
              {isMenuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile, façon menu pause. */}
      <nav
        id="menu-mobile"
        aria-label="Navigation mobile"
        hidden={!isMenuOpen}
        className="px-5 pt-1 pb-6 md:hidden"
      >
        <div className="bg-surface-panel px-5 py-4 pixel-panel">
          <p aria-hidden="true" className="pb-2 font-pixel text-pixel-sm text-on-surface-muted uppercase">
            Pause
          </p>
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => {
                    playSound('select')
                    setIsMenuOpen(false)
                  }}
                  aria-current={stateOf(link.href) === 'active' ? 'location' : undefined}
                  className={`group flex min-h-11 items-center gap-2 font-display text-title-md ${linkStateClasses[stateOf(link.href)]}`}
                >
                  <CursorIcon
                    className={`h-4 w-3 shrink-0 text-primary ${cursorStateClasses[stateOf(link.href)]}`}
                  />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Barre d'XP : progression de la lecture, en segments, posée sur la bordure basse de l'en-tête. */}
      <div aria-hidden="true" className="absolute inset-x-0 -bottom-1 h-1 print:hidden">
        <div className="h-full origin-left scale-x-0 bg-progress [mask-image:repeating-linear-gradient(to_right,#000_0_12px,transparent_12px_16px)] motion-safe:animate-scroll-progress" />
      </div>
    </header>
  )
}
