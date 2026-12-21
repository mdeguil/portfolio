import type { Project } from '../data/portfolio.ts'
import { ButtonLink } from './ButtonLink.tsx'
import { ExternalLinkIcon } from './icons/ExternalLinkIcon.tsx'
import { ProjectCard } from './ProjectCard.tsx'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'

type ProjectsProps = {
  projects: Project[]
  githubUrl: string
}

/** Le premier projet est le projet phare, en pleine largeur ; les autres suivent sur deux colonnes. */
export function Projects({ projects, githubUrl }: ProjectsProps) {
  const [featuredProject, ...otherProjects] = projects

  return (
    <Section id="projets" title="Projets" prompt="Montre-moi tes projets">
      {featuredProject ? (
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          <li className="md:col-span-2">
            <Reveal className="h-full">
              <ProjectCard project={featuredProject} layout="wide" isFeatured />
            </Reveal>
          </li>
          {otherProjects.map((project, index) => {
            // Nombre impair de projets restants : le dernier, seul sur sa ligne, passe en pleine largeur.
            const isAlone = otherProjects.length % 2 === 1 && index === otherProjects.length - 1
            return (
              <li key={project.id} className={isAlone ? 'md:col-span-2' : undefined}>
                {/* Sur deux colonnes, la carte de droite apparaît juste après celle de gauche. */}
                <Reveal delay={index % 2 === 0 ? 0 : 1} className="h-full">
                  <ProjectCard project={project} layout={isAlone ? 'wide' : 'stacked'} />
                </Reveal>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-body-md text-on-surface-muted">Projets à venir.</p>
      )}

      <div>
        <ButtonLink href={githubUrl} variant="secondary" isExternal>
          Tous mes projets sur GitHub
          <ExternalLinkIcon className="h-4 w-4 shrink-0" />
        </ButtonLink>
      </div>
    </Section>
  )
}
