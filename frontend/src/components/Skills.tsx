import type { SkillGroup } from '../data/portfolio.ts'
import { useInView } from '../hooks/useInView.ts'
import { staggerStyle } from '../utils/motion.ts'
import { trackSpotlight } from '../utils/spotlight.ts'
import { Chip } from './Chip.tsx'
import { Section } from './Section.tsx'

type SkillsProps = {
  groups: SkillGroup[]
}

type RevealState = 'hidden' | 'shown'

// Les groupes arrivent de la gauche l'un après l'autre, puis leurs technologies apparaissent en cascade.
const rowClasses: Record<RevealState, string> = {
  hidden: 'motion-safe:-translate-x-3 motion-safe:opacity-0 print:translate-x-0 print:opacity-100',
  shown: 'translate-x-0 opacity-100',
}

const chipClasses: Record<RevealState, string> = {
  hidden: 'motion-safe:scale-75 motion-safe:opacity-0 print:scale-100 print:opacity-100',
  shown: 'scale-100 opacity-100',
}

/** Compétences par groupe, une ligne par groupe : le nom à gauche, les technologies à droite. */
export function Skills({ groups }: SkillsProps) {
  const { ref, isInView } = useInView<HTMLDivElement>()
  const state: RevealState = isInView ? 'shown' : 'hidden'

  return (
    <Section id="competences" title="Compétences" prompt="Quelle est ta stack ?">
      <div
        ref={ref}
        onPointerMove={trackSpotlight}
        className="group/panel relative flex flex-col overflow-hidden rounded-lg border border-outline bg-surface-panel"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-spotlight opacity-0 transition-opacity duration-300 group-hover/panel:opacity-100 print:hidden"
        />
        {groups.map((group, groupIndex) => (
          <div
            key={group.id}
            style={staggerStyle(groupIndex)}
            className={`group/row relative flex flex-col gap-3 border-b border-outline px-5 py-5 last:border-b-0 motion-safe:transition motion-safe:duration-500 motion-safe:ease-out motion-safe:[transition-delay:calc(var(--i)*90ms)] md:grid md:grid-cols-[14rem_minmax(0,1fr)] md:items-baseline md:gap-8 md:px-6 ${rowClasses[state]}`}
          >
            <div className="flex items-baseline justify-between gap-3 md:flex-col md:justify-start md:gap-1">
              <h3 className="font-mono text-code-md font-semibold text-on-surface transition-colors duration-150 ease-out group-hover/row:text-primary">
                {group.title}
              </h3>
              <p className="shrink-0 font-mono text-code-sm whitespace-nowrap text-on-surface-muted tabular-nums">
                {group.skills.length} {group.skills.length > 1 ? 'éléments' : 'élément'}
              </p>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {group.skills.map((skill, skillIndex) => (
                <li
                  key={skill}
                  style={staggerStyle(groupIndex * 3 + skillIndex)}
                  className={`motion-safe:transition motion-safe:duration-300 motion-safe:ease-out motion-safe:[transition-delay:calc(150ms_+_var(--i)*35ms)] ${chipClasses[state]}`}
                >
                  <Chip label={skill} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
