import type { Profile } from '../data/portfolio.ts'
import { useAgentSequence, type AgentPhase } from '../hooks/useAgentSequence.ts'
import { ArrowRightIcon } from './icons/ArrowRightIcon.tsx'
import { CheckIcon } from './icons/CheckIcon.tsx'
import { SpinnerIcon } from './icons/SpinnerIcon.tsx'
import { ProfilePhoto } from './ProfilePhoto.tsx'
import { StreamText } from './StreamText.tsx'

/** Chiffres réels du portfolio, annoncés par l'agent après la lecture du profil. */
export type ProfileStats = {
  projects: number
  skills: number
  steps: number
}

type HeroProps = {
  profile: Profile
  stats: ProfileStats
}

type SuggestionKind = 'main' | 'other'

const suggestions: { href: string; label: string; kind: SuggestionKind }[] = [
  { href: '#projets', label: 'Voir mes projets', kind: 'main' },
  { href: '#competences', label: 'Ma stack', kind: 'other' },
  { href: '#parcours', label: 'Mon parcours', kind: 'other' },
  { href: '#contact', label: 'Me contacter', kind: 'other' },
]

const suggestionClasses: Record<SuggestionKind, string> = {
  main: 'border-primary bg-primary text-on-primary hover:brightness-110',
  other: 'border-outline bg-surface-panel text-on-surface hover:border-outline-strong',
}

// Tout est dans la page dès le départ (lecteurs d'écran, impression) : la séquence ne fait que dévoiler.
const revealClasses = {
  hidden: 'motion-safe:translate-y-2 motion-safe:opacity-0 print:translate-y-0 print:opacity-100',
  shown: 'translate-y-0 opacity-100',
} as const

const reveal = (isShown: boolean) =>
  `motion-safe:transition motion-safe:duration-500 motion-safe:ease-out ${revealClasses[isShown ? 'shown' : 'hidden']}`

function pluralize(count: number, singular: string, plural: string) {
  return `${count} ${count > 1 ? plural : singular}`
}

const phaseLabels: Record<AgentPhase, string> = {
  prompt: 'en attente',
  reading: 'lecture…',
  answer: 'réponse…',
  done: 'terminé',
}

const phaseDotClasses: Record<AgentPhase, string> = {
  prompt: 'bg-outline-strong',
  reading: 'bg-primary',
  answer: 'bg-primary',
  done: 'bg-success',
}

/** Haut de page en session d'agent : une demande, la lecture du profil, puis la réponse qui s'écrit. */
export function Hero({ profile, stats }: HeroProps) {
  const { phase, hasReached, finish } = useAgentSequence()
  const isReadingDone = hasReached('answer')

  return (
    <section className="mx-auto max-w-6xl px-5 pt-8 pb-12 md:px-8 md:pt-16 md:pb-20">
      <div className="overflow-hidden rounded-lg border border-outline bg-surface-panel shadow-[0_1px_0_var(--color-outline),0_24px_48px_-32px_color-mix(in_oklab,var(--color-on-surface)_35%,transparent)]">
        <div className="flex items-center justify-between gap-4 border-b border-outline px-4 py-3 font-mono text-code-sm text-on-surface-muted md:px-6">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="hidden gap-1.5 sm:flex">
              <span className="h-2.5 w-2.5 rounded-full bg-outline-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-outline-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-outline-strong" />
            </span>
            {/* Dit clairement que les réponses sont écrites à l'avance : aucun modèle ne répond en direct. */}
            <span className="sm:pl-2">session · réponses préparées</span>
          </span>
          {/* État de la session. Décoratif : masqué aux lecteurs d'écran. */}
          <span aria-hidden="true" className="flex shrink-0 items-center gap-2">
            <span className={`h-1.5 w-1.5 rounded-full ${phaseDotClasses[phase]}`} />
            <span className="hidden sm:inline">{phaseLabels[phase]}</span>
          </span>
        </div>

        <div className="flex flex-col gap-8 px-4 py-6 md:gap-10 md:px-10 md:py-10">
          {/* Demande du visiteur. */}
          <p className="max-w-md self-end rounded-lg rounded-br-sm bg-surface-sunken px-4 py-3 text-body-md text-on-surface motion-safe:animate-fade-up">
            Présente-toi en quelques mots.
          </p>

          <div className="flex flex-col gap-6 md:gap-8">
            {/* Étape de l'agent : lecture du profil, avec les vrais chiffres du portfolio. */}
            <p
              className={`flex w-fit items-center gap-2.5 rounded-md border border-outline px-3 py-2 font-mono text-code-sm text-on-surface-muted ${reveal(hasReached('reading'))}`}
            >
              {isReadingDone ? (
                <CheckIcon className="h-4 w-4 shrink-0 text-success" />
              ) : (
                <SpinnerIcon className="h-4 w-4 shrink-0 text-primary motion-safe:animate-spin" />
              )}
              {isReadingDone
                ? `Profil lu · ${pluralize(stats.projects, 'projet', 'projets')} · ${pluralize(stats.skills, 'compétence', 'compétences')} · ${pluralize(stats.steps, 'étape', 'étapes')}`
                : 'Lecture du profil…'}
            </p>

            <div className={`flex flex-col-reverse gap-6 md:flex-row md:items-start md:justify-between md:gap-12 ${reveal(isReadingDone)}`}>
              <div className="flex flex-col gap-4 md:gap-5">
                <h1 className="font-mono text-display-mobile text-balance text-on-surface md:text-display">
                  {profile.name}
                </h1>
                <p className="font-mono text-title-md text-primary md:text-title-lg">{profile.role}</p>
                <p className="max-w-2xl text-body-lg text-pretty text-on-surface-muted">
                  <StreamText text={profile.pitch} isActive={isReadingDone} onDone={finish} />
                </p>
              </div>
              <ProfilePhoto name={profile.name} photo={profile.photo} />
            </div>

            {/* Visible dès qu'un lien reçoit le focus, même avant la fin de la séquence (navigation au clavier). */}
            <nav
              aria-label="Suggestions"
              className={`focus-within:translate-y-0 focus-within:opacity-100 ${reveal(hasReached('done'))}`}
            >
              <ul className="flex flex-wrap gap-2.5">
                {suggestions.map((suggestion) => (
                  <li key={suggestion.href}>
                    <a
                      href={suggestion.href}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-label-lg transition duration-150 ease-out ${suggestionClasses[suggestion.kind]}`}
                    >
                      {suggestion.label}
                      {suggestion.kind === 'main' && <ArrowRightIcon className="h-4 w-4 shrink-0" />}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
