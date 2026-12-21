import type { Profile } from '../data/portfolio.ts'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'

type AboutProps = {
  profile: Profile
}

export function About({ profile }: AboutProps) {
  return (
    <Section id="a-propos" title="À propos" prompt="Parle-moi de toi">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-16">
        <Reveal>
          <p className="max-w-3xl text-body-lg text-pretty text-on-surface">{profile.about}</p>
        </Reveal>

        {/* Repères clés, présentés comme une sortie structurée : clé à gauche, valeur à droite. */}
        <Reveal delay={1}>
          <dl className="flex flex-col rounded-lg border border-outline bg-surface-panel font-mono">
            {profile.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-1 border-b border-outline px-5 py-4 last:border-b-0"
              >
                <dt className="text-code-sm text-on-surface-muted">{fact.label}</dt>
                <dd className="text-code-md font-semibold text-on-surface">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
