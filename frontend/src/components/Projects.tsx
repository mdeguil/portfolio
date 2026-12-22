import type { Project } from '../data/portfolio.ts'
import { ExternalLinkIcon } from './icons/ExternalLinkIcon.tsx'
import { projectAnchor } from '../utils/projectAnchor.ts'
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
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {projects.map((project, index) => (
            // Le premier projet occupe toute la largeur, les autres vont par deux et apparaissent l'un après l'autre.
            <li
              key={project.id}
              id={projectAnchor(project.id)}
              className={`scroll-mt-24 md:scroll-mt-28 ${index === 0 ? 'md:col-span-2' : ''}`}
            >
              <Reveal delay={index > 0 && index % 2 === 0 ? 1 : 0} className="h-full">
                <ProjectCard project={project} layout={index === 0 ? 'featured' : 'stacked'} />
              </Reveal>
            </li>
          ))}
        </ul>
      )}

      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-1.5 self-start text-label-lg text-primary transition-opacity duration-150 ease-out hover:opacity-80"
      >
        Tous mes projets sur GitHub
        <ExternalLinkIcon className="h-4 w-4 shrink-0" />
      </a>
    </Section>
  )
}
