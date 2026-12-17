import type { Project } from '../data/portfolio.ts'
import { ProjectCard } from './ProjectCard.tsx'
import { Section } from './Section.tsx'

type ProjectsProps = {
  projects: Project[]
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <Section id="projets" title="Projets">
      {projects.length === 0 ? (
        <p className="text-body-md text-on-surface-muted">Projets à venir.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
