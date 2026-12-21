import type { Project } from '../data/portfolio.ts'
import { ButtonLink } from './ButtonLink.tsx'
import { ExternalLinkIcon } from './icons/ExternalLinkIcon.tsx'
import { ProjectCard, type PlaceholderTone } from './ProjectCard.tsx'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'

type ProjectsProps = {
  projects: Project[]
  githubUrl: string
}

/** Le premier projet est la quête principale, en pleine largeur ; les autres suivent sur deux colonnes. */
export function Projects({ projects, githubUrl }: ProjectsProps) {
  const [mainProject, ...sideProjects] = projects

  return (
    <Section id="projets" title="Projets" kicker="Quêtes">
      {mainProject ? (
        <ul className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          <li className="md:col-span-2">
            <Reveal className="h-full">
              <ProjectCard project={mainProject} quest="main" layout="wide" />
            </Reveal>
          </li>
          {sideProjects.map((project, index) => {
            // Nombre impair de quêtes annexes : la dernière, seule sur sa ligne, passe en pleine largeur.
            const isAlone = sideProjects.length % 2 === 1 && index === sideProjects.length - 1
            return (
              <li key={project.id} className={isAlone ? 'md:col-span-2' : undefined}>
                {/* Sur deux colonnes, la carte de droite apparaît juste après celle de gauche. */}
                <Reveal delay={index % 2 === 0 ? 0 : 1} className="h-full">
                  <ProjectCard
                    project={project}
                    layout={isAlone ? 'wide' : 'stacked'}
                    placeholderTone={(index % 3) as PlaceholderTone}
                  />
                </Reveal>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-body-md text-on-surface-muted">Projets à venir.</p>
      )}

      <div className="pt-2">
        <ButtonLink href={githubUrl} variant="secondary" isExternal>
          Tous mes projets sur GitHub
          <ExternalLinkIcon className="h-3 w-3 shrink-0" />
        </ButtonLink>
      </div>
    </Section>
  )
}
