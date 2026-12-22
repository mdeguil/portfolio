import type { CSSProperties, ReactNode } from 'react'
import type { TraitFigure as Figure } from '../data/portfolio.ts'

const HEIGHT = 72
const DOTS_PER_ROW = 14

const popClasses = 'origin-center transform-fill motion-safe:animate-appear print:animate-none'

function delay(milliseconds: number) {
  return { '--delay': `${milliseconds}ms` } as CSSProperties
}

/** Une pastille par mutant éliminé. */
function Mutants({ count }: { count: number }) {
  return Array.from({ length: count }, (_, index) => (
    <circle
      key={index}
      cx={6 + (index % DOTS_PER_ROW) * 16}
      cy={6 + Math.floor(index / DOTS_PER_ROW) * 15}
      r="5"
      // 37 est premier avec 70 : l'ordre d'apparition semble désordonné, sans hasard.
      style={delay(((index * 37) % count) * 16)}
      className={`fill-primary ${popClasses}`}
    />
  ))
}

/** Un mur qui monte : chaque mois garde les blocs du précédent et ajoute les siens, plus clairs. */
function Blocks({ months }: { months: { label: string; total: number }[] }) {
  const base = HEIGHT - 18
  return months.map(({ label, total }, column) => {
    const previous = months[column - 1]?.total ?? 0
    return (
      <g key={label} transform={`translate(${column * 46} 0)`}>
        {Array.from({ length: total }, (_, row) => (
          <rect
            key={row}
            y={base - 7 - row * 9}
            width="36"
            height="7"
            rx="2"
            style={delay(column * 260 + row * 50)}
            className={`${row < previous ? 'fill-outline-strong' : 'fill-primary'} ${popClasses}`}
          />
        ))}
        <text y={HEIGHT - 2} className="fill-on-surface-muted text-label-sm">
          {label}
        </text>
      </g>
    )
  })
}

/** Chaque personne reliée à toutes les autres. La pastille plus claire est Matéo. */
function Team({ size }: { size: number }) {
  const people = Array.from({ length: size }, (_, index) => {
    const angle = (index / size) * 2 * Math.PI - Math.PI / 2
    return { x: 36 + Math.cos(angle) * 28, y: 38 + Math.sin(angle) * 28 }
  })
  const links = people.flatMap((a, index) => people.slice(index + 1).map((b) => `M${a.x} ${a.y}L${b.x} ${b.y}`))
  return (
    <>
      <path d={links.join('')} style={delay(500)} className={`stroke-outline-strong ${popClasses}`} />
      {people.map(({ x, y }, index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r={index === 0 ? 9 : 7}
          style={delay(index * 110)}
          className={`${index === 0 ? 'fill-skin' : 'fill-primary'} ${popClasses}`}
        />
      ))}
    </>
  )
}

function renderFigure(figure: Figure): ReactNode {
  switch (figure.kind) {
    case 'mutants':
      return <Mutants count={figure.count} />
    case 'blocks':
      return <Blocks months={figure.months} />
    case 'team':
      return <Team size={figure.size} />
  }
}

type TraitFigureProps = {
  figure: Figure
}

/** Petit graphique décoratif : le texte du trait dit la même chose. S'anime quand le parent passe à `[--play:running]`. */
export function TraitFigure({ figure }: TraitFigureProps) {
  return (
    <svg aria-hidden="true" viewBox={`0 0 226 ${HEIGHT}`} fill="none" className="h-18 self-start overflow-visible">
      {renderFigure(figure)}
    </svg>
  )
}
