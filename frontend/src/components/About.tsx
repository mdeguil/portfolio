import type { Profile } from '../data/portfolio.ts'
import { Reveal, type RevealDelay } from './Reveal.tsx'
import { Section } from './Section.tsx'

type AboutProps = {
  profile: Profile
}

export function About({ profile }: AboutProps) {
  return (
    <Section id="a-propos" title="À propos">
      <p className="max-w-3xl text-body-md text-pretty text-on-surface-muted">{profile.about}</p>

      <dl className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6">
        {profile.facts.map((fact, index) => (
          // Le <Reveal> est lui-même le groupe <div> du <dl> : les cartes apparaissent l'une après l'autre.
          <Reveal
            key={fact.label}
            delay={Math.min(index, 2) as RevealDelay}
            className="flex flex-col gap-1 rounded-lg border border-outline bg-surface-container p-4 md:gap-1.5 md:p-6"
          >
            <dt className="text-label-sm text-on-surface-muted">{fact.label}</dt>
            <dd className="text-title-md text-on-surface">{fact.value}</dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  )
}
