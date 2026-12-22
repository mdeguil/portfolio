import type { Project } from '../data/portfolio.ts'
import { trackPointer } from '../utils/trackPointer.ts'
import { Chip } from './Chip.tsx'
import { ExternalLinkIcon } from './icons/ExternalLinkIcon.tsx'
import { GitHubIcon } from './icons/GitHubIcon.tsx'
import { ProjectVisual } from './ProjectVisual.tsx'

type ProjectCardLayout = 'stacked' | 'featured'

type ProjectCardProps = {
  project: Project
  /** `featured` : sur desktop, capture en grand à gauche et texte à droite. */
  layout?: ProjectCardLayout
}

// L'image se rogne elle-même, au rayon intérieur de la carte (rayon moins la bordure) : la carte ne rogne pas
// son contenu, car le halo déborde sur sa bordure.
const mediaClasses: Record<ProjectCardLayout, string> = {
  stacked: 'rounded-t-[calc(var(--radius-lg)-1px)]',
  featured:
    'rounded-t-[calc(var(--radius-lg)-1px)] md:w-3/5 md:shrink-0 md:rounded-l-[calc(var(--radius-lg)-1px)] md:rounded-tr-none',
}

const articleClasses: Record<ProjectCardLayout, string> = {
  stacked: 'flex-col',
  // Une grande carte s'incline moins : le même angle déplacerait beaucoup plus ses bords.
  featured: 'flex-col [--tilt:0.35] md:flex-row',
}

const titleClasses: Record<ProjectCardLayout, string> = {
  stacked: 'text-headline-md',
  featured: 'text-headline-md md:text-headline-lg',
}

export function ProjectCard({ project, layout = 'stacked' }: ProjectCardProps) {
  const hasLinks = Boolean(project.repoUrl || project.demoUrl)
  const demoLabel = project.demoLabel ?? 'Démo'

  return (
    // Le survol est détecté par ce conteneur fixe, pas par la carte qui s'incline : sinon, près d'un bord,
    // la carte pourrait s'écarter de la souris, perdre le survol, se redresser et osciller.
    <div onPointerMove={trackPointer} className="group h-full">
      <article
        className={`relative flex h-full rounded-lg border border-outline bg-surface-container transition duration-200 ease-out transform-3d motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:tilt-3d ${articleClasses[layout]}`}
      >
        <div className={`aspect-video overflow-hidden bg-shirt ${mediaClasses[layout]}`}>
          {project.image ? (
            <img
              src={project.image.src}
              alt={project.image.alt}
              loading="lazy"
              className="h-full w-full origin-top-left object-cover object-left-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"
            />
          ) : project.drawing ? (
            <ProjectVisual drawing={project.drawing} />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center text-headline-md font-casual text-outline-strong"
            >
              {project.title}
            </div>
          )}
        </div>

        {/* Plans en profondeur : au survol, le texte puis les liens avancent devant la capture. */}
        <div className="flex flex-1 flex-col justify-between gap-4 p-5 transform-3d md:p-6">
          <div className="flex flex-col gap-3 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-z-6">
            <h3 className={`font-extrabold font-casual text-on-surface ${titleClasses[layout]}`}>
              {project.title}
            </h3>
            <p className="text-body-md text-pretty text-on-surface-muted">{project.description}</p>
            <ul aria-label="Technologies" className="flex flex-wrap gap-2 pt-1">
              {project.tags.map((tag) => (
                <li key={tag}>
                  <Chip label={tag} />
                </li>
              ))}
            </ul>
          </div>

          {hasLinks && (
            <footer className="flex items-center gap-6 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-z-10">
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
        </div>

        {/* Halo qui suit la souris le long de la bordure. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] border-spotlight opacity-0 transition-opacity duration-300 print:hidden motion-safe:group-hover:opacity-100"
        />
      </article>
    </div>
  )
}
