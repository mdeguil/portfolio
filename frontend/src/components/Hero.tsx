import type { Profile } from '../data/portfolio.ts'
import { ButtonLink } from './ButtonLink.tsx'
import { ProfilePhoto } from './ProfilePhoto.tsx'

type HeroProps = {
  profile: Profile
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-24">
      <div className="flex flex-col gap-6 md:flex-row-reverse md:items-center md:justify-between md:gap-12">
        <div className="motion-safe:animate-fade-up motion-safe:[animation-delay:300ms]">
          <ProfilePhoto name={profile.name} photo={profile.photo} />
        </div>

        <div className="flex flex-col gap-6 md:max-w-2xl">
          <div className="flex flex-col gap-2 motion-safe:animate-fade-up md:gap-3">
            <h1 className="text-display-mobile text-balance text-on-surface md:text-display">
              {profile.name}
            </h1>
            <p className="text-title-md text-primary md:text-headline-md">{profile.role}</p>
          </div>

          <p className="text-body-md text-pretty text-on-surface-muted motion-safe:animate-fade-up motion-safe:[animation-delay:100ms] md:text-body-lg">
            {profile.pitch}
          </p>

          <div className="flex flex-col gap-3 pt-1 motion-safe:animate-fade-up motion-safe:[animation-delay:200ms] md:flex-row md:items-center md:gap-4 md:pt-2">
            <ButtonLink href="#projets" variant="primary">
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
