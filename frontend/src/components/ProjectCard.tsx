import type { Project } from '../data/portfolio.ts'
import { Chip } from './Chip.tsx'
import { ExternalLinkIcon } from './icons/ExternalLinkIcon.tsx'
import { GitHubIcon } from './icons/GitHubIcon.tsx'
import { Row } from './Row.tsx'

const linkClasses =
  'inline-flex min-h-11 items-center gap-2 text-label-md underline decoration-outline-strong decoration-1 underline-offset-4 transition-colors duration-150 ease-out hover:decoration-current'

const imageClasses = 'aspect-video w-full rounded-lg border border-outline object-cover object-left-top'

type ProjectCardProps = {
  project: Project
  /** Projet mis en avant : sa capture occupe toute la largeur, au-dessus du texte. */
  isLead?: boolean
}

/** Un projet : titre et liens à gauche, description et capture éventuelle à droite. */
export function ProjectCard({ project, isLead = false }: ProjectCardProps) {
  const hasLinks = Boolean(project.repoUrl || project.demoUrl)
  const demoLabel = project.demoLabel ?? 'Démo'

  return (
    <article className="flex flex-col gap-6">
      {isLead && project.image && (
        <img src={project.image.src} alt={project.image.alt} loading="lazy" className={imageClasses} />
      )}

      <Row
        aside={
          <>
            <h3 className="text-headline-md font-bold">{project.title}</h3>
            {project.context && <p className="text-label-md text-on-surface-muted">{project.context}</p>}
            {hasLinks && (
              <div className="flex gap-5">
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
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${demoLabel} de ${project.title}`}
                    className={linkClasses}
                  >
                    {demoLabel}
                    <ExternalLinkIcon className="h-4 w-4 shrink-0" />
                  </a>
                )}
              </div>
            )}
          </>
        }
      >
        <p className="max-w-2xl text-body-md text-pretty text-on-surface-muted">{project.description}</p>
        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Chip label={tag} />
            </li>
          ))}
        </ul>
        {!isLead && project.image && (
          <img src={project.image.src} alt={project.image.alt} loading="lazy" className={`mt-2 max-w-lg ${imageClasses}`} />
        )}
      </Row>
    </article>
  )
}
