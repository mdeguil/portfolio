import type { Project } from '../data/portfolio.ts'
import { accentPanelClasses } from '../utils/accentClasses.ts'
import { ProjectLinks } from './ProjectLinks.tsx'
import { ProjectTags } from './ProjectTags.tsx'

type LeadProjectProps = {
  project: Project
}

/** Projet mis en avant : toute la largeur, texte et grande capture sur sa couleur (`teal` ou `violet`, voir `tone-accent`). */
export function LeadProject({ project }: LeadProjectProps) {
  return (
    <article
      className={`grid gap-8 overflow-hidden rounded-xl tone-accent lg:grid-cols-[5fr_7fr] lg:gap-10 ${accentPanelClasses[project.accent]}`}
    >
      <div className="flex flex-col gap-5 px-6 pt-8 md:px-10 md:pt-10 lg:justify-center lg:py-12 lg:pr-0">
        <div className="flex flex-col gap-1">
          <h3 className="text-headline-xl font-bold font-stretch-expanded">{project.title}</h3>
          {project.context && <p className="text-label-lg text-on-surface-muted">{project.context}</p>}
        </div>
        <p className="max-w-2xl text-body-md text-pretty">{project.description}</p>
        <ProjectTags tags={project.tags} />
        <ProjectLinks project={project} />
      </div>
      {/* La capture sort du cadre à droite et en bas. */}
      <div className="self-end pl-6 md:pl-10 lg:pt-12 lg:pl-0">
        <img
          src={project.image.src}
          alt={project.image.alt}
          loading="lazy"
          className="aspect-16/10 w-full rounded-tl-lg object-cover object-left-top shadow-lg"
        />
      </div>
    </article>
  )
}
