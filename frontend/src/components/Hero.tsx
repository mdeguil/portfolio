import { useRef } from 'react'
import type { Profile } from '../data/portfolio.ts'
import { ButtonLink } from './ButtonLink.tsx'
import { LivingPortrait } from './LivingPortrait.tsx'
import { ShaderBackground } from './ShaderBackground.tsx'
import { WaveText } from './WaveText.tsx'

type HeroProps = {
  profile: Profile
}

export function Hero({ profile }: HeroProps) {
  const portraitRef = useRef<HTMLDivElement>(null)

  return (
    // Remonte sous l'en-tête, de la même couleur en haut de page. Le bas du portrait est rogné ici :
    // le t-shirt se prolonge dans la section suivante, du même bleu.
    <section className="tone-iris relative isolate -mt-16 overflow-clip pt-16 md:-mt-20 md:pt-20">
      <ShaderBackground centerRef={portraitRef} />

      <div className="mx-auto grid max-w-7xl items-end gap-8 px-5 pt-8 md:grid-cols-[1.2fr_1fr] md:gap-4 md:px-8 md:pt-6">
        <div className="flex flex-col gap-5 md:gap-7 md:self-center md:pb-16">
          <div className="flex flex-col gap-4 md:gap-6">
            <h1 className="text-display">
              <WaveText text={profile.name} stacked />
            </h1>
            <p className="text-headline-md font-bold motion-safe:animate-fade-up motion-safe:[animation-delay:500ms] md:text-headline-lg">
              {profile.role}
            </p>
          </div>

          <p className="max-w-md text-body-md text-pretty text-on-surface-muted motion-safe:animate-fade-up motion-safe:[animation-delay:600ms] md:text-body-lg">
            {profile.pitch}
          </p>

          <div className="flex flex-wrap gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:700ms]">
            <ButtonLink href="#projets" variant="primary">
              Voir mes projets
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Me contacter
            </ButtonLink>
          </div>
        </div>

        <div ref={portraitRef} className="mx-auto w-full max-w-sm md:max-w-none">
          <LivingPortrait crop="bust" alt={profile.portraitAlt} className="w-full" />
        </div>
      </div>
    </section>
  )
}
