import type { SkillGroup } from '../data/portfolio.ts'
import { Chip } from './Chip.tsx'
import { Reveal, type RevealDelay } from './Reveal.tsx'
import { Section } from './Section.tsx'

type SkillsProps = {
  groups: SkillGroup[]
}

export function Skills({ groups }: SkillsProps) {
  return (
    <Section id="competences" title="Compétences" spacing="spacious">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
        {groups.map((group, index) => (
          <Reveal
            key={group.id}
            delay={Math.min(index, 2) as RevealDelay}
            className="flex flex-col gap-3 md:gap-4"
          >
            <h3 className="text-title-md text-on-surface">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill}>
                  <Chip label={skill} size="md" />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
