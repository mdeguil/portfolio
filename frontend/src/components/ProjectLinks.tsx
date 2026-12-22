import type { Project } from '../data/portfolio.ts'
import { ExternalLinkIcon } from './icons/ExternalLinkIcon.tsx'
import { GitHubIcon } from './icons/GitHubIcon.tsx'

const linkClasses =
  'inline-flex min-h-11 items-center gap-2 text-label-lg underline decoration-outline-strong decoration-1 underline-offset-4 transition-colors duration-150 ease-out hover:decoration-current'

type ProjectLinksProps = {
  project: Project
}

/** Liens d'un projet vers son code et sa démo. N'affiche rien s'il n'en a pas. */
export function ProjectLinks({ project }: ProjectLinksProps) {
  if (!project.repoUrl && !project.demoUrl) return null
  const demoLabel = project.demoLabel ?? 'Démo'

  return (
    <div className="flex flex-wrap gap-x-6">
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${demoLabel} de ${project.title}`}
          className={linkClasses}
        >
          <ExternalLinkIcon className="h-4 w-4 shrink-0" />
          {demoLabel}
        </a>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Code source de ${project.title}`}
          className={linkClasses}
        >
          <GitHubIcon className="h-4 w-4 shrink-0" />
          Code
        </a>
      )}
    </div>
  )
}
