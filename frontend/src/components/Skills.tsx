import { useState } from 'react'
import type { Project, SkillGroup } from '../data/portfolio.ts'
import { type Accent, accentBorderClasses } from '../utils/accentClasses.ts'
import { projectAnchor } from '../utils/anchors.ts'
import { Reveal, type RevealDelay } from './Reveal.tsx'
import { Section } from './Section.tsx'

type SkillsProps = {
  groups: SkillGroup[]
  projects: Project[]
}

const skillClasses = 'inline-flex min-h-11 items-center rounded-md border px-3 text-label-md'

const skillStateClasses = {
  active: 'border-primary bg-primary text-on-primary',
  idle: 'border-outline-strong hover:border-primary',
} as const

/** Un projet garde sa couleur, sauf s'il n'utilise pas la compétence choisie. */
function projectStateClasses(accent: Accent, isDimmed: boolean) {
  return isDimmed ? 'border-transparent text-on-surface-muted' : `${accentBorderClasses[accent]} text-on-surface`
}

function usesSkill(project: Project, skill: string) {
  return project.tags.includes(skill) || Boolean(project.otherSkills?.includes(skill))
}

/**
 * Compétences reliées aux projets : choisir une compétence estompe ceux qui ne l'utilisent pas
 * (d'après `tags` et `otherSkills`). Une compétence sans projet est une étiquette sans bordure, non cliquable.
 */
export function Skills({ groups, projects }: SkillsProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const active = hovered ?? selected
  const selectedProjects = projects.filter((project) => selected && usesSkill(project, selected))

  const isDimmed = (project: Project) => active !== null && !usesSkill(project, active)

  return (
    <Section id="competences" title="Compétences">
      <div className="grid gap-8 md:grid-cols-[13rem_1fr]">
        {/* Sur mobile, la liste reste visible sous l'en-tête pendant qu'on touche les compétences. */}
        <div className="sticky top-16 z-10 -mx-5 flex flex-col gap-3 self-start bg-surface px-5 py-3 md:static md:mx-0 md:gap-4 md:p-0">
          <p className="text-label-md text-pretty text-on-surface-muted">
            Choisissez une compétence pour voir dans quels projets je l'ai utilisée.
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1">
            {projects.map((project) => (
              <li key={project.id}>
                <a
                  href={`#${projectAnchor(project.id)}`}
                  className={`flex min-h-8 items-center border-l-4 pl-3 text-title-md underline decoration-transparent underline-offset-4 transition-colors duration-200 ease-out hover:decoration-current ${projectStateClasses(project.accent, isDimmed(project))}`}
                >
                  {project.title}
                </a>
              </li>
            ))}
          </ul>
          <p role="status" className="sr-only">
            {selected && `${selected} : ${selectedProjects.map((project) => project.title).join(', ')}`}
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {groups.map((group, index) => (
            <Reveal key={group.id} delay={Math.min(index, 2) as RevealDelay} className="flex flex-col gap-3">
              <h3 className="text-title-md">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    {projects.some((project) => usesSkill(project, skill)) ? (
                      <button
                        type="button"
                        aria-pressed={selected === skill}
                        onClick={() => setSelected((current) => (current === skill ? null : skill))}
                        onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(skill)}
                        onPointerLeave={() => setHovered(null)}
                        className={`${skillClasses} cursor-pointer transition-colors duration-150 ease-out ${skillStateClasses[active === skill ? 'active' : 'idle']}`}
                      >
                        {skill}
                      </button>
                    ) : (
                      <span className={`${skillClasses} border-transparent bg-surface-container`}>{skill}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
