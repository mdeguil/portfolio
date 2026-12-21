import type { SkillGroup } from '../data/portfolio.ts'
import { Chip } from './Chip.tsx'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'

type SkillsProps = {
  groups: SkillGroup[]
}

/** Compétences par groupe, une ligne par groupe : le nom à gauche, les technologies à droite. */
export function Skills({ groups }: SkillsProps) {
  return (
    <Section id="competences" title="Compétences" prompt="Quelle est ta stack ?">
      <Reveal>
        <div className="flex flex-col rounded-lg border border-outline bg-surface-panel">
          {groups.map((group) => (
            <div
              key={group.id}
              className="flex flex-col gap-3 border-b border-outline px-5 py-5 last:border-b-0 md:grid md:grid-cols-[14rem_minmax(0,1fr)] md:items-baseline md:gap-8 md:px-6"
            >
              <div className="flex items-baseline justify-between gap-3 md:flex-col md:justify-start md:gap-1">
                <h3 className="font-mono text-code-md font-semibold text-on-surface">{group.title}</h3>
                <p className="shrink-0 font-mono text-code-sm whitespace-nowrap text-on-surface-muted tabular-nums">
                  {group.skills.length} {group.skills.length > 1 ? 'éléments' : 'élément'}
                </p>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <Chip label={skill} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
