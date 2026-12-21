import { useState } from 'react'
import type { Profile } from '../data/portfolio.ts'
import { useAgentSequence, type AgentPhase } from '../hooks/useAgentSequence.ts'
import { canAnimate, staggerStyle } from '../utils/motion.ts'
import { ArrowRightIcon } from './icons/ArrowRightIcon.tsx'
import { ReplayIcon } from './icons/ReplayIcon.tsx'
import { LetterReveal } from './LetterReveal.tsx'
import { NeuralBackground } from './NeuralBackground.tsx'
import { ProfilePhoto } from './ProfilePhoto.tsx'
import { ReadingStatus, type ProfileStats } from './ReadingStatus.tsx'
import { StreamText } from './StreamText.tsx'

type HeroProps = {
  profile: Profile
  stats: ProfileStats
}

/** Ce que l'agent fait pendant la lecture du profil, une étape après l'autre. */
const readingSteps = ['Lecture du profil…', 'Parcours des projets…', 'Tri des compétences…', 'Lecture du parcours…']

type SuggestionKind = 'main' | 'other'

const suggestions: { href: string; label: string; kind: SuggestionKind }[] = [
  { href: '#projets', label: 'Voir mes projets', kind: 'main' },
  { href: '#competences', label: 'Ma stack', kind: 'other' },
  { href: '#parcours', label: 'Mon parcours', kind: 'other' },
  { href: '#contact', label: 'Me contacter', kind: 'other' },
]

const suggestionClasses: Record<SuggestionKind, string> = {
  main: 'border-primary bg-primary text-on-primary hover:brightness-110',
  other: 'border-outline bg-surface-panel text-on-surface hover:border-primary hover:text-primary',
}

// Tout est dans la page dès le départ (lecteurs d'écran, impression) : la séquence ne fait que dévoiler.
const revealClasses = {
  hidden: 'motion-safe:translate-y-2 motion-safe:opacity-0 print:translate-y-0 print:opacity-100',
  shown: 'translate-y-0 opacity-100',
} as const

const reveal = (isShown: boolean) =>
  `motion-safe:transition motion-safe:duration-500 motion-safe:ease-out ${revealClasses[isShown ? 'shown' : 'hidden']}`

// Suggestions en cascade ; visibles dès qu'un lien reçoit le focus (navigation au clavier).
const suggestionRevealClasses = {
  hidden:
    'motion-safe:translate-y-2 motion-safe:opacity-0 group-focus-within/suggestions:translate-y-0 group-focus-within/suggestions:opacity-100 print:translate-y-0 print:opacity-100',
  shown: 'translate-y-0 opacity-100',
} as const

const phaseLabels: Record<AgentPhase, string> = {
  prompt: 'nouvelle demande',
  reading: 'lecture…',
  answer: 'réponse…',
  done: 'terminé',
}

const phaseDotClasses: Record<AgentPhase, string> = {
  prompt: 'bg-outline-strong',
  reading: 'bg-primary motion-safe:animate-pulse-dot',
  answer: 'bg-primary motion-safe:animate-pulse-dot',
  done: 'bg-success',
}

// Le portrait se dévoile de haut en bas, suivi d'une ligne d'analyse.
const photoClasses = {
  idle: '',
  active: 'motion-safe:animate-clip-down print:animate-none',
} as const

const scanClasses = {
  idle: 'hidden',
  active: 'motion-safe:animate-scan motion-reduce:hidden',
} as const

/** Haut de page en session d'agent : une demande, la lecture du profil, puis la réponse qui s'écrit. */
export function Hero({ profile, stats }: HeroProps) {
  const { phase, hasReached, completedSteps, run, finish, replay } = useAgentSequence(readingSteps.length)
  const [isAnimated] = useState(canAnimate)
  const isReadingDone = hasReached('answer')
  const photoState = isReadingDone ? 'active' : 'idle'
  const suggestionState = hasReached('done') ? 'shown' : 'hidden'

  return (
    <section className="relative isolate overflow-hidden">
      <NeuralBackground isBusy={phase === 'reading' || phase === 'answer'} />

      <div className="mx-auto flex max-w-6xl flex-col justify-center px-5 pt-8 pb-12 md:min-h-[calc(100svh-7rem)] md:px-8 md:py-16">
        <div className="overflow-hidden rounded-lg border border-outline bg-surface-panel/90 shadow-[0_1px_0_var(--color-outline),0_24px_48px_-32px_color-mix(in_oklab,var(--color-on-surface)_35%,transparent)]">
          <div className="flex items-center justify-between gap-4 border-b border-outline px-4 py-2 font-mono text-code-sm text-on-surface-muted md:px-6">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="hidden gap-1.5 sm:flex">
                <span className="h-2.5 w-2.5 rounded-full bg-outline-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-outline-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-outline-strong" />
              </span>
              {/* Dit clairement que les réponses sont écrites à l'avance : aucun modèle ne répond en direct. */}
              <span className="sm:pl-2">session · réponses préparées</span>
            </span>
            <span className="flex shrink-0 items-center gap-3">
              {/* État de la session. Décoratif : masqué aux lecteurs d'écran. */}
              <span aria-hidden="true" className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${phaseDotClasses[phase]}`} />
                <span className="hidden sm:inline">{phaseLabels[phase]}</span>
              </span>
              {/* Toujours présent (même pendant la séquence) pour ne jamais perdre le focus du clavier.
                  `after:-inset-2` agrandit la zone de clic sans grossir la barre. */}
              {isAnimated && (
                <button
                  type="button"
                  onClick={replay}
                  aria-label="Rejouer la présentation"
                  className="relative inline-flex min-h-8 items-center gap-1.5 rounded-sm px-2 text-on-surface-muted transition-colors duration-150 ease-out after:absolute after:-inset-2 hover:bg-surface-sunken hover:text-on-surface print:hidden"
                >
                  <ReplayIcon className="h-3.5 w-3.5 shrink-0" />
                  {/* Sur mobile, l'icône seule laisse la place au titre de la session. */}
                  <span aria-hidden="true" className="hidden sm:inline">
                    rejouer
                  </span>
                </button>
              )}
            </span>
          </div>

          {/* `key` : relancer la session remet tous les éléments animés à zéro. */}
          <div key={run} className="flex flex-col gap-8 px-4 py-6 md:gap-10 md:px-10 md:py-10">
            {/* Demande du visiteur, qui arrive comme un message envoyé. */}
            <p className="max-w-md origin-bottom-right self-end rounded-lg rounded-br-sm bg-surface-sunken px-4 py-3 text-body-md text-on-surface motion-safe:animate-bubble-in">
              Présente-toi en quelques mots.
            </p>

            <div className="flex flex-col gap-6 md:gap-8">
              {/* Étapes de l'agent, puis résumé avec les vrais chiffres du portfolio. */}
              <p
                className={`flex w-fit items-start gap-2.5 rounded-md border border-outline bg-surface-panel px-3 py-2 font-mono text-code-sm text-on-surface-muted ${reveal(hasReached('reading'))}`}
              >
                <ReadingStatus
                  steps={readingSteps}
                  completedSteps={completedSteps}
                  isDone={isReadingDone}
                  stats={stats}
                />
              </p>

              <div
                className={`flex flex-col-reverse gap-6 md:flex-row md:items-start md:justify-between md:gap-12 ${reveal(isReadingDone)}`}
              >
                <div className="flex flex-col gap-4 md:gap-5">
                  <h1 className="font-mono text-display-mobile text-balance text-on-surface md:text-display">
                    <LetterReveal text={profile.name} isActive={isReadingDone} />
                  </h1>
                  <p className="font-mono text-title-md text-primary md:text-title-lg">{profile.role}</p>
                  <p className="max-w-2xl text-body-lg text-pretty text-on-surface-muted">
                    <StreamText text={profile.pitch} isActive={isReadingDone} onDone={finish} />
                  </p>
                </div>
                <div className="relative w-fit shrink-0 overflow-hidden rounded-lg">
                  <div className={photoClasses[photoState]}>
                    <ProfilePhoto name={profile.name} photo={profile.photo} />
                  </div>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 h-0.5 bg-primary shadow-[0_0_14px_2px_var(--color-primary)] print:hidden ${scanClasses[photoState]}`}
                  />
                </div>
              </div>

              <nav
                aria-label="Suggestions"
                className={`group/suggestions focus-within:translate-y-0 focus-within:opacity-100 ${reveal(hasReached('done'))}`}
              >
                <ul className="flex flex-wrap gap-2.5">
                  {suggestions.map((suggestion, index) => (
                    <li
                      key={suggestion.href}
                      style={staggerStyle(index)}
                      className={`motion-safe:transition motion-safe:duration-500 motion-safe:ease-out motion-safe:[transition-delay:calc(var(--i)*80ms)] ${suggestionRevealClasses[suggestionState]}`}
                    >
                      <a
                        href={suggestion.href}
                        className={`group/link inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-label-lg transition duration-150 ease-out motion-safe:active:scale-[0.97] ${suggestionClasses[suggestion.kind]}`}
                      >
                        {suggestion.label}
                        {suggestion.kind === 'main' && (
                          <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 ease-out motion-safe:group-hover/link:translate-x-0.5" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
