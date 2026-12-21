import type { Project } from '../data/portfolio.ts'
import { trackPointer } from '../utils/trackPointer.ts'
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
    // Le survol est détecté par ce conteneur fixe, pas par la carte qui s'incline : sinon, près d'un bord,
    // la carte pourrait s'écarter de la souris, perdre le survol, se redresser et osciller.
    <div onPointerMove={trackPointer} className="group h-full">
      <article className="relative flex h-full flex-col justify-between rounded-lg border border-outline bg-surface-container transition duration-200 ease-out transform-3d group-hover:border-outline-strong motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:tilt-3d">
        {/* Plans en profondeur : au survol, le texte puis les liens avancent devant la capture. */}
        <div className="transform-3d">
          {/* La carte ne rogne pas son contenu (le halo déborde sur sa bordure) : l'image se rogne elle-même, au rayon intérieur de la carte (rayon moins la bordure). */}
          <div className="aspect-video w-full overflow-hidden rounded-t-[calc(var(--radius-lg)-1px)] border-b border-outline bg-surface">
            {project.image ? (
              <img
                src={project.image.src}
                alt={project.image.alt}
                loading="lazy"
                className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"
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

          <div className="flex flex-col gap-3 p-5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-z-6 md:p-6">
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
          <footer className="flex items-center gap-6 px-5 pt-1 pb-5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-z-10 md:px-6 md:pt-2 md:pb-6">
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

        {/* Halo qui suit la souris : léger dans la carte, plus marqué sur la bordure. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-spotlight opacity-0 transition-opacity duration-300 print:hidden motion-safe:group-hover:opacity-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] border-spotlight opacity-0 transition-opacity duration-300 print:hidden motion-safe:group-hover:opacity-100"
        />
      </article>
    </div>
  )
}
