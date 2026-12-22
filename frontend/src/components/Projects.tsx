import type { Project } from '../data/portfolio.ts'
import { projectAnchor } from '../utils/anchors.ts'
import { GitHubIcon } from './icons/GitHubIcon.tsx'
import { LeadProject } from './LeadProject.tsx'
import { ProjectCard } from './ProjectCard.tsx'
import { Reveal, type RevealDelay } from './Reveal.tsx'
import { Section } from './Section.tsx'

type ProjectsProps = {
  /** Le premier est mis en avant, les autres sont en grille, avec le lien vers GitHub dans la dernière case. */
  projects: Project[]
  githubUrl: string
}

export function Projects({ projects, githubUrl }: ProjectsProps) {
  const [lead, ...others] = projects

  return (
    <Section id="projets" title="Projets" layout="stacked">
      {!lead && <p className="text-body-md text-on-surface-muted">Projets à venir.</p>}

      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {lead && (
          <li id={projectAnchor(lead.id)} className="col-span-full scroll-mt-24">
            <Reveal>
              <LeadProject project={lead} />
            </Reveal>
          </li>
        )}
        {others.map((project, index) => (
          <li key={project.id} id={projectAnchor(project.id)} className="scroll-mt-24">
            <Reveal delay={(index % 3) as RevealDelay} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}
        <li>
          <Reveal delay={(others.length % 3) as RevealDelay}>
            {/* Même hauteur que le fond coloré des captures voisines. */}
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-4 rounded-xl bg-surface-container px-6 py-10 text-title-md text-primary transition-colors duration-150 ease-out hover:bg-primary hover:text-on-primary sm:aspect-33/20 sm:py-0"
            >
              <GitHubIcon className="h-10 w-10" />
              Tous mes projets sur GitHub
            </a>
          </Reveal>
        </li>
      </ul>
    </Section>
  )
}
