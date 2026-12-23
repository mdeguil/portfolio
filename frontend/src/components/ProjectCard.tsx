import type { Project } from '../data/portfolio.ts'
import { accentPanelClasses } from '../utils/accentClasses.ts'
import { ProjectLinks } from './ProjectLinks.tsx'
import { ProjectTags } from './ProjectTags.tsx'

type ProjectCardProps = {
  project: Project
}

/** Carte d'un projet : capture sur sa couleur, puis texte. Les liens s'alignent en bas d'une carte à l'autre. */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col gap-5">
      <div className={`overflow-hidden rounded-xl px-5 pt-5 md:px-6 md:pt-6 ${accentPanelClasses[project.accent]}`}>
        {/* `drop-shadow` suit aussi le contour des captures à fond transparent. */}
        <img
          src={project.image.src}
          alt={project.image.alt}
          loading="lazy"
          className="aspect-16/10 w-full rounded-t-md object-cover object-top drop-shadow-lg"
        />
      </div>
      <div className="flex grow flex-col gap-3">
        <div>
          <h3 className="text-headline-md font-bold">{project.title}</h3>
          {project.context && <p className="text-label-md text-on-surface-muted">{project.context}</p>}
        </div>
        <p className="text-body-md text-pretty text-on-surface-muted">{project.description}</p>
        <ProjectTags tags={project.tags} />
        <div className="mt-auto">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}
