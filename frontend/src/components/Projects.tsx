import type { Project } from '../data/portfolio.ts'
import { projectAnchor } from '../utils/anchors.ts'
import { ExternalLinkIcon } from './icons/ExternalLinkIcon.tsx'
import { ProjectCard } from './ProjectCard.tsx'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'

type ProjectsProps = {
  projects: Project[]
  githubUrl: string
}

export function Projects({ projects, githubUrl }: ProjectsProps) {
  return (
    <Section id="projets" title="Projets">
      {projects.length === 0 ? (
        <p className="text-body-md text-on-surface-muted">Projets à venir.</p>
      ) : (
        <ul className="flex flex-col gap-12 md:gap-14">
          {projects.map((project, index) => (
            <li key={project.id} id={projectAnchor(project.id)} className="scroll-mt-24">
              <Reveal>
                <ProjectCard project={project} isLead={index === 0} />
              </Reveal>
            </li>
          ))}
        </ul>
      )}

      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-2 self-start text-label-lg underline decoration-outline-strong decoration-1 underline-offset-4 transition-colors duration-150 ease-out hover:decoration-current"
      >
        Tous mes projets sur GitHub
        <ExternalLinkIcon className="h-4 w-4 shrink-0" />
      </a>
    </Section>
  )
}
