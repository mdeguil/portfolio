import type { Profile } from '../data/portfolio.ts'
import { ButtonLink } from './ButtonLink.tsx'
import { CursorIcon } from './icons/CursorIcon.tsx'
import { DuskScene } from './DuskScene.tsx'
import { ProfilePhoto } from './ProfilePhoto.tsx'
import { TypewriterText } from './TypewriterText.tsx'

type HeroProps = {
  profile: Profile
}

/** Haut de page en écran de sélection du personnage, devant un crépuscule en pixel art. */
export function Hero({ profile }: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <DuskScene />

      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pt-12 pb-72 md:flex-row-reverse md:items-center md:justify-between md:gap-16 md:px-8 md:pt-20 md:pb-80">
        <div className="motion-safe:animate-pixel-in motion-safe:[animation-delay:240ms]">
          <ProfilePhoto name={profile.name} photo={profile.photo} />
        </div>

        <div className="flex flex-col gap-6 md:max-w-2xl md:gap-8">
          <div className="flex flex-col gap-4 motion-safe:animate-pixel-in">
            <p className="font-pixel text-pixel-md text-accent uppercase">Joueur 1</p>
            <h1 className="font-display text-display-mobile text-balance text-on-surface [text-shadow:4px_4px_0_var(--color-accent),8px_8px_0_var(--color-ink)] md:text-display">
              {profile.name}
            </h1>
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-2">
              <span className="font-pixel text-pixel-md text-on-surface-muted uppercase">Classe</span>
              <span className="font-display text-title-md text-primary md:text-title-lg">{profile.role}</span>
            </p>
          </div>

          <p className="max-w-xl text-body-md text-pretty text-on-surface-muted motion-safe:animate-pixel-in motion-safe:[animation-delay:120ms] md:text-body-lg">
            <TypewriterText text={profile.pitch} delay={600} />
          </p>

          <div className="flex flex-col gap-5 pt-2 motion-safe:animate-pixel-in motion-safe:[animation-delay:360ms] sm:flex-row sm:items-center">
            <ButtonLink href="#projets" variant="primary">
              <CursorIcon className="h-4 w-3 shrink-0" />
              Voir mes projets
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Me contacter
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
