import type { SkillGroup } from '../data/portfolio.ts'
import { Reveal, type RevealDelay } from './Reveal.tsx'
import { Section } from './Section.tsx'

type SkillsProps = {
  groups: SkillGroup[]
}

/** Inventaire : un sac par groupe de compétences, une case par compétence. */
export function Skills({ groups }: SkillsProps) {
  return (
    <Section id="competences" title="Compétences" kicker="Inventaire">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
        {groups.map((group, index) => (
          <Reveal
            key={group.id}
            delay={Math.min(index, 2) as RevealDelay}
            className="flex flex-col gap-5 bg-surface-panel p-5 pixel-panel md:p-6"
          >
            <div className="flex items-baseline justify-between gap-3 pb-4 pixel-rule">
              <h3 className="font-display text-title-md text-on-surface">{group.title}</h3>
              <p className="shrink-0 font-pixel text-pixel-sm text-on-surface-muted uppercase tabular-nums">
                {group.skills.length} {group.skills.length > 1 ? 'objets' : 'objet'}
              </p>
            </div>
            <ul className="flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="bg-surface-slot px-3 py-2 text-label-md text-on-surface pixel-border [--pixel-border:var(--color-outline)] transition-colors duration-100 hover:text-primary hover:[--pixel-border:var(--color-primary)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
