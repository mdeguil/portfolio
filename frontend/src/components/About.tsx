import type { Profile } from '../data/portfolio.ts'
import { useInView } from '../hooks/useInView.ts'
import { staggerStyle } from '../utils/motion.ts'
import { trackSpotlight } from '../utils/spotlight.ts'
import { Section } from './Section.tsx'
import { StreamText } from './StreamText.tsx'

type AboutProps = {
  profile: Profile
}

/** Texte long : écrit plus vite que la réponse du haut de page. */
const ABOUT_WORD_MS = 14

type RevealState = 'hidden' | 'shown'

const factClasses: Record<RevealState, string> = {
  hidden: 'motion-safe:translate-x-3 motion-safe:opacity-0 print:translate-x-0 print:opacity-100',
  shown: 'translate-x-0 opacity-100',
}

export function About({ profile }: AboutProps) {
  const text = useInView<HTMLParagraphElement>()
  const facts = useInView<HTMLDivElement>()
  const factState: RevealState = facts.isInView ? 'shown' : 'hidden'

  return (
    <Section id="a-propos" title="À propos" prompt="Parle-moi de toi">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-16">
        {/* La présentation s'écrit comme une réponse, quand elle arrive à l'écran. */}
        <p ref={text.ref} className="max-w-3xl text-body-lg text-pretty text-on-surface">
          <StreamText text={profile.about} isActive={text.isInView} interval={ABOUT_WORD_MS} />
        </p>

        {/* Repères clés, présentés comme une sortie structurée : clé à gauche, valeur à droite.
            Le halo est posé sur l'enveloppe : une <dl> ne peut contenir que ses groupes. */}
        <div
          ref={facts.ref}
          onPointerMove={trackSpotlight}
          className="group/facts relative h-fit overflow-hidden rounded-lg border border-outline bg-surface-panel"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-spotlight opacity-0 transition-opacity duration-300 group-hover/facts:opacity-100 print:hidden"
          />
          <dl className="relative flex flex-col font-mono">
            {profile.facts.map((fact, index) => (
              <div
                key={fact.label}
                style={staggerStyle(index)}
                className={`relative flex flex-col gap-1 border-b border-outline px-5 py-4 last:border-b-0 motion-safe:transition motion-safe:duration-500 motion-safe:ease-out motion-safe:[transition-delay:calc(var(--i)*110ms)] ${factClasses[factState]}`}
              >
                <dt className="text-code-sm text-on-surface-muted">{fact.label}</dt>
                <dd className="text-code-md font-semibold text-on-surface">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
