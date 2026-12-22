import type { Trait } from '../data/portfolio.ts'
import { useInView } from '../hooks/useInView.ts'
import { TraitFigure } from './TraitFigure.tsx'

type TraitsProps = {
  traits: Trait[]
}

export function Traits({ traits }: TraitsProps) {
  const { ref, isInView } = useInView<HTMLUListElement>(0.3)

  return (
    <ul
      ref={ref}
      className={`grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-14 ${isInView ? '[--play:running]' : '[--play:paused]'}`}
    >
      {traits.map((trait) => (
        <li key={trait.id} className="flex flex-col gap-4">
          <TraitFigure figure={trait.figure} />
          <h3 className="text-headline-md font-extrabold">{trait.title}</h3>
          <p className="max-w-md text-body-md text-pretty text-on-surface-muted">{trait.proof}</p>
        </li>
      ))}
    </ul>
  )
}
