import type { Profile } from '../data/portfolio.ts'
import type { PlanRow } from '../utils/careerPlan.ts'
import { ButtonLink } from './ButtonLink.tsx'
import { CareerPlan } from './CareerPlan.tsx'

type HeroProps = {
  profile: Profile
  plan: PlanRow[]
}

export function Hero({ profile, plan }: HeroProps) {
  return (
    <section className="tone-brand">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 pt-10 pb-12 md:gap-10 md:px-8 md:pt-12 md:pb-16">
        <h1 className="-ml-[0.04em] text-display font-bold font-stretch-expanded md:text-display-wide">{profile.name}</h1>

        <div className="flex flex-col gap-6 md:grid md:grid-cols-[var(--spacing-aside)_1fr] md:gap-0">
          <p className="text-headline-md font-semibold">{profile.role}</p>
          <div className="flex flex-col gap-6">
            <p className="max-w-2xl text-body-md text-pretty text-on-surface-muted md:text-body-lg">{profile.pitch}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#projets" variant="primary">
                Voir mes projets
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary">
                Me contacter
              </ButtonLink>
            </div>
          </div>
        </div>

        <CareerPlan rows={plan} />
      </div>
    </section>
  )
}
