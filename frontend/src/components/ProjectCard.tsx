import type { Project } from '../data/portfolio.ts'
import { Chip } from './Chip.tsx'
import { ExternalLinkIcon } from './icons/ExternalLinkIcon.tsx'
import { GitHubIcon } from './icons/GitHubIcon.tsx'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const hasLinks = Boolean(project.repoUrl || project.demoUrl)
  const demoLabel = project.demoLabel ?? 'Démo'

  return (
    <article className="flex h-full flex-col justify-between overflow-hidden rounded-lg border border-outline bg-surface-container transition duration-150 ease-out hover:border-outline-strong motion-safe:hover:-translate-y-1">
      <div>
        <div className="aspect-video w-full overflow-hidden border-b border-outline bg-surface">
          {project.image ? (
            <img
              src={project.image.src}
              alt={project.image.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center text-headline-md text-outline-strong"
            >
              {project.title}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 p-5 md:p-6">
          <h3 className="text-title-md text-on-surface">{project.title}</h3>
          <p className="text-body-md text-on-surface-muted">{project.description}</p>
          <ul aria-label="Technologies" className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Chip label={tag} size="sm" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {hasLinks && (
        <footer className="flex items-center gap-6 px-5 pt-1 pb-5 md:px-6 md:pt-2 md:pb-6">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Code source de ${project.title}`}
              className="inline-flex min-h-11 items-center gap-2 text-label-md text-on-surface transition-colors duration-150 ease-out hover:text-primary"
            >
              <GitHubIcon className="h-4 w-4 shrink-0" />
              Code
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${demoLabel} de ${project.title}`}
              className="inline-flex min-h-11 items-center gap-1.5 text-label-md text-primary transition-opacity duration-150 ease-out hover:opacity-80"
            >
              {demoLabel}
              <ExternalLinkIcon className="h-4 w-4 shrink-0" />
            </a>
          )}
        </footer>
      )}
    </article>
  )
}
