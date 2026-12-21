type StackTickerProps = {
  skills: string[]
}

/**
 * Bandeau qui fait défiler la stack sous le haut de page (décor : la liste lisible est dans « Compétences »).
 * Le contenu est doublé pour boucler sans saut ; le défilement s'arrête au survol et avec « réduire les animations ».
 */
export function StackTicker({ skills }: StackTickerProps) {
  const loop = [...skills, ...skills]

  return (
    <div aria-hidden="true" className="flex items-stretch border-y border-outline bg-surface-panel print:hidden">
      <span className="flex shrink-0 items-center gap-2 border-r border-outline px-4 font-mono text-code-sm text-primary md:px-8">
        <span className="h-1.5 w-1.5 rounded-full bg-primary motion-safe:animate-pulse-dot" />
        stack
      </span>
      <div className="min-w-0 flex-1 overflow-hidden mask-fade-x">
        <ul className="flex w-max motion-safe:animate-marquee hover:[animation-play-state:paused]">
          {loop.map((skill, index) => (
            <li
              key={`${skill}-${index}`}
              className="flex items-center gap-3 py-3 pr-6 font-mono text-code-md whitespace-nowrap text-on-surface-muted"
            >
              <span className="text-primary">◆</span>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
