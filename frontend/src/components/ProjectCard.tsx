import type { Project } from '../data/portfolio.ts'
import { Chip } from './Chip.tsx'
import { ExternalLinkIcon } from './icons/ExternalLinkIcon.tsx'
import { GitHubIcon } from './icons/GitHubIcon.tsx'

/** `wide` : capture à gauche du texte à partir de `md:` ; `stacked` : capture au-dessus. */
export type ProjectCardLayout = 'wide' | 'stacked'

type ProjectCardProps = {
  project: Project
  layout?: ProjectCardLayout
  /** Projet phare : titre plus grand. */
  isFeatured?: boolean
}

const layoutClasses: Record<ProjectCardLayout, string> = {
  wide: 'flex flex-col md:grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]',
  stacked: 'flex flex-col',
}

// En mise en page large, la capture prend la hauteur du texte : cadrage en haut à gauche, là où sont les titres.
const mediaClasses: Record<ProjectCardLayout, string> = {
  wide: 'aspect-video border-b border-outline md:aspect-auto md:h-full md:min-h-72 md:border-r md:border-b-0',
  stacked: 'aspect-video border-b border-outline',
}

const imageClasses: Record<ProjectCardLayout, string> = {
  wide: 'object-cover object-left-top',
  stacked: 'object-cover',
}

const bodyClasses: Record<ProjectCardLayout, string> = {
  wide: 'gap-4 p-6 md:justify-center md:p-10',
  stacked: 'gap-3 p-5 md:p-6',
}

const titleClasses = {
  featured: 'text-headline-md',
  regular: 'text-title-lg',
} as const

const linkClasses =
  'inline-flex min-h-11 items-center gap-2 font-mono text-code-md transition-colors duration-150 ease-out'

/** Carte de projet : capture, description, technologies et liens. */
export function ProjectCard({ project, layout = 'stacked', isFeatured = false }: ProjectCardProps) {
  const hasLinks = Boolean(project.repoUrl || project.demoUrl)
  const demoLabel = project.demoLabel ?? 'Démo'

  return (
    <article
      className={`h-full overflow-hidden rounded-lg border border-outline bg-surface-panel transition duration-200 ease-out hover:border-outline-strong motion-safe:hover:-translate-y-0.5 ${layoutClasses[layout]}`}
    >
      <div className={`overflow-hidden bg-surface-sunken ${mediaClasses[layout]}`}>
        {project.image ? (
          <img
            src={project.image.src}
            alt={project.image.alt}
            loading="lazy"
            className={`h-full w-full ${imageClasses[layout]}`}
          />
        ) : (
          // Sans capture : un canevas vide et le dossier du projet.
          <div aria-hidden="true" className="flex h-full w-full items-end bg-dot-grid p-5 md:p-6">
            <span className="rounded-sm border border-outline bg-surface-panel px-2.5 py-1.5 font-mono text-code-sm text-on-surface-muted">
              ~/projets/{project.id}
            </span>
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col ${bodyClasses[layout]}`}>
        <h3 className={`font-mono text-on-surface ${titleClasses[isFeatured ? 'featured' : 'regular']}`}>
          {project.title}
        </h3>
        <p className="text-body-md text-pretty text-on-surface-muted">{project.description}</p>
        <ul aria-label="Technologies" className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Chip label={tag} />
            </li>
          ))}
        </ul>

        {hasLinks && (
          <div className="mt-auto flex flex-wrap items-center gap-6 pt-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Code source de ${project.title}`}
                className={`${linkClasses} text-on-surface hover:text-primary`}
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
                className={`${linkClasses} text-primary underline-offset-4 hover:underline`}
              >
                {demoLabel}
                <ExternalLinkIcon className="h-4 w-4 shrink-0" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
