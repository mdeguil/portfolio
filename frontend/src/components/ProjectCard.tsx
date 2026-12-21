import type { Project } from '../data/portfolio.ts'
import { Chip } from './Chip.tsx'
import { ExternalLinkIcon } from './icons/ExternalLinkIcon.tsx'
import { GitHubIcon } from './icons/GitHubIcon.tsx'

/** `main` : quête principale (projet phare) ; `side` : quête annexe. */
export type QuestKind = 'main' | 'side'

/** `wide` : capture à gauche du texte à partir de `md:` ; `stacked` : capture au-dessus. */
export type ProjectCardLayout = 'wide' | 'stacked'

/** Couleur de l'encart des projets sans capture, choisie selon leur position pour varier. */
export type PlaceholderTone = 0 | 1 | 2

type ProjectCardProps = {
  project: Project
  quest?: QuestKind
  layout?: ProjectCardLayout
  placeholderTone?: PlaceholderTone
}

const kickerLabels: Record<QuestKind, string> = {
  main: 'Quête principale',
  side: 'Quête annexe',
}

const titleClasses: Record<QuestKind, string> = {
  main: 'text-headline-md',
  side: 'text-title-lg',
}

const layoutClasses: Record<ProjectCardLayout, string> = {
  wide: 'flex flex-col md:grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]',
  stacked: 'flex flex-col',
}

// En mise en page large, la capture prend la hauteur du texte : cadrage en haut à gauche, là où sont les titres.
const mediaClasses: Record<ProjectCardLayout, string> = {
  wide: 'aspect-video border-b-4 border-ink md:aspect-auto md:h-full md:min-h-72 md:border-r-4 md:border-b-0',
  stacked: 'aspect-video border-b-4 border-ink',
}

const imageClasses: Record<ProjectCardLayout, string> = {
  wide: 'object-cover object-left-top',
  stacked: 'object-cover',
}

const bodyClasses: Record<ProjectCardLayout, string> = {
  wide: 'gap-4 p-6 md:justify-center md:p-10',
  stacked: 'gap-3 p-5 md:p-6',
}

const placeholderClasses: Record<PlaceholderTone, string> = {
  0: 'text-progress [--dither:var(--color-dusk-2)]',
  1: 'text-accent [--dither:var(--color-dusk-3)]',
  2: 'text-primary [--dither:var(--color-dusk-1)]',
}

// Couleur de bordure fixée : sinon les liens hériteraient de la bordure jaune de la carte survolée.
const linkClasses =
  'inline-flex min-h-11 items-center gap-2 bg-surface-slot px-4 pt-2 pb-2.5 font-display text-label-lg pixel-border [--pixel-border:var(--color-ink)] transition-colors duration-100'

/** Carte de projet présentée comme une quête : capture, description, technologies et liens. */
export function ProjectCard({
  project,
  quest = 'side',
  layout = 'stacked',
  placeholderTone = 0,
}: ProjectCardProps) {
  const hasLinks = Boolean(project.repoUrl || project.demoUrl)
  const demoLabel = project.demoLabel ?? 'Démo'

  return (
    <article
      className={`h-full bg-surface-panel pixel-panel transition-transform duration-150 ease-[steps(2,end)] hover:[--pixel-border:var(--color-primary)] motion-safe:hover:-translate-y-1 ${layoutClasses[layout]}`}
    >
      <div className={`overflow-hidden bg-surface-slot ${mediaClasses[layout]}`}>
        {project.image ? (
          <img
            src={project.image.src}
            alt={project.image.alt}
            loading="lazy"
            className={`h-full w-full ${imageClasses[layout]}`}
          />
        ) : (
          <div
            aria-hidden="true"
            className={`flex h-full w-full items-center justify-center bg-dither p-6 font-display text-headline-md text-center [text-shadow:4px_4px_0_var(--color-ink)] ${placeholderClasses[placeholderTone]}`}
          >
            {project.title}
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col ${bodyClasses[layout]}`}>
        <p className="font-pixel text-pixel-sm text-primary uppercase">{kickerLabels[quest]}</p>
        <h3 className={`font-display text-on-surface ${titleClasses[quest]}`}>{project.title}</h3>
        <p className="text-body-md text-pretty text-on-surface-muted">{project.description}</p>
        <ul aria-label="Technologies" className="flex flex-wrap gap-3 pt-2">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Chip label={tag} />
            </li>
          ))}
        </ul>

        {hasLinks && (
          <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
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
                className={`${linkClasses} text-primary hover:text-on-surface`}
              >
                {demoLabel}
                <ExternalLinkIcon className="h-3 w-3 shrink-0" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
