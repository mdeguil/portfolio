import type { Profile } from '../data/portfolio.ts'
import { Reveal, type RevealDelay } from './Reveal.tsx'
import { Section } from './Section.tsx'

type AboutProps = {
  profile: Profile
}

/** Fiche du personnage : présentation en boîte de dialogue, et caractéristiques à côté. */
export function About({ profile }: AboutProps) {
  const firstName = profile.name.split(/\s+/)[0] ?? profile.name

  return (
    <Section id="a-propos" title="À propos" kicker="Fiche perso">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-16">
        <Reveal>
          {/* Boîte de dialogue : le texte est écrit à la première personne, l'étiquette nomme qui parle. */}
          <div className="relative mt-4 bg-surface-panel px-5 pt-9 pb-6 pixel-panel md:px-8 md:pt-10 md:pb-8">
            <p
              aria-hidden="true"
              className="absolute -top-5 left-4 bg-primary px-3 pt-1 pb-1.5 font-display text-label-lg font-semibold text-on-primary pixel-border md:left-6"
            >
              {firstName}
            </p>
            <p className="text-body-md text-pretty text-on-surface md:text-body-lg">{profile.about}</p>
          </div>
        </Reveal>

        <dl className="flex flex-col">
          {profile.facts.map((fact, index) => (
            // Le <Reveal> est lui-même le groupe <div> du <dl> : les lignes apparaissent l'une après l'autre.
            <Reveal
              key={fact.label}
              delay={Math.min(index, 2) as RevealDelay}
              className="flex flex-col gap-1 py-5 pixel-rule first:pt-0"
            >
              <dt className="font-pixel text-pixel-sm text-on-surface-muted uppercase">{fact.label}</dt>
              <dd className="font-display text-title-md text-on-surface md:text-title-lg">{fact.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  )
}
