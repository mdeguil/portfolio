import type { Project } from '../data/portfolio.ts'
import { projectAnchor } from '../utils/anchors.ts'
import { ExternalLinkIcon } from './icons/ExternalLinkIcon.tsx'
import { LeadProject } from './LeadProject.tsx'
import { ProjectCard } from './ProjectCard.tsx'
import { Reveal, type RevealDelay } from './Reveal.tsx'
import { Section } from './Section.tsx'

type ProjectsProps = {
  /** Le premier est mis en avant, les autres sont en grille. */
  projects: Project[]
  githubUrl: string
}

export function Projects({ projects, githubUrl }: ProjectsProps) {
  const [lead, ...others] = projects

  return (
    <Section id="projets" title="Projets" layout="stacked">
      {lead ? (
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <li id={projectAnchor(lead.id)} className="col-span-full scroll-mt-24">
            <Reveal>
              <LeadProject project={lead} />
            </Reveal>
          </li>
          {others.map((project, index) => (
            <li key={project.id} id={projectAnchor(project.id)} className="scroll-mt-24">
              <Reveal delay={(index % 3) as RevealDelay} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-body-md text-on-surface-muted">Projets à venir.</p>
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
