import { useState } from 'react'
import type { Project, SkillGroup } from '../data/portfolio.ts'
import { projectAnchor } from '../utils/projectAnchor.ts'
import { Reveal, type RevealDelay } from './Reveal.tsx'
import { Section } from './Section.tsx'

type SkillsProps = {
  groups: SkillGroup[]
  projects: Project[]
}

const skillClasses = 'inline-flex min-h-11 items-center rounded-md border-2 px-3 text-label-md'

const skillStateClasses = {
  active: 'border-primary bg-primary text-on-primary',
  idle: 'border-outline-strong bg-surface-chip text-on-surface-chip',
} as const

const projectStateClasses = {
  // Aucune compétence choisie.
  neutral: 'font-bold font-casual text-on-surface',
  used: 'font-black font-casual text-primary',
  unused: 'font-light font-linear text-on-surface-muted opacity-70',
} as const

function usesSkill(project: Project, skill: string) {
  return project.tags.includes(skill) || Boolean(project.otherSkills?.includes(skill))
}

/**
 * Compétences reliées aux projets : choisir une compétence allume les projets qui l'utilisent
 * (`tags` et `otherSkills`). Une compétence sans projet est une étiquette sans bordure, non cliquable.
 */
export function Skills({ groups, projects }: SkillsProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const active = hovered ?? selected
  const selectedProjects = projects.filter((project) => selected && usesSkill(project, selected))

  const getProjectState = (project: Project) => {
    if (active === null) return 'neutral'
    return usesSkill(project, active) ? 'used' : 'unused'
  }

  return (
    <Section id="competences" title="Compétences">
      <div className="grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-16">
        {/* Sur mobile, la liste reste visible sous l'en-tête pendant qu'on touche les compétences. */}
        <div className="sticky top-16 z-10 -mx-5 flex flex-col gap-3 self-start bg-surface px-5 py-3 md:static md:mx-0 md:gap-5 md:p-0">
          <p className="text-label-md text-on-surface-muted md:text-body-md">
            Choisissez une compétence pour voir dans quels projets je l'ai utilisée.
          </p>
          <ul className="grid grid-cols-2 gap-x-4 md:grid-cols-1 md:gap-1">
            {projects.map((project) => (
              <li key={project.id}>
                <a
                  href={`#${projectAnchor(project.id)}`}
                  className={`inline-flex min-h-8 items-center text-title-md transition-colors duration-300 ease-out hover:text-primary motion-safe:transition-all md:min-h-11 md:text-headline-lg ${projectStateClasses[getProjectState(project)]}`}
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
              <h3 className="text-title-md text-on-surface">{group.title}</h3>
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
                        className={`${skillClasses} cursor-pointer transition hover:border-primary duration-150 ease-out motion-safe:active:scale-95 ${skillStateClasses[active === skill ? 'active' : 'idle']}`}
                      >
                        {skill}
                      </button>
                    ) : (
                      <span className={`${skillClasses} border-transparent bg-surface-chip text-on-surface-chip`}>{skill}</span>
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
