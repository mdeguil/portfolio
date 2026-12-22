import { type CSSProperties, useState } from 'react'
import type { ProjectDrawing } from '../data/portfolio.ts'
import { useInView } from '../hooks/useInView.ts'

const PULSE_PATH =
  'M0 200H110L124 178L138 200H160L172 218L196 70L222 268L240 200H262Q282 156 304 200H372L386 178L400 200H422L434 218L458 70L484 268L502 200H524Q544 156 566 200H640'

/** Électrocardiogramme qui se trace. */
function Pulse() {
  return (
    <>
      <path d="M0 80H640M0 140H640M0 200H640M0 260H640" className="stroke-outline-strong/40" />
      <path
        d={PULSE_PATH}
        pathLength={1}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-skin [stroke-dasharray:1] motion-safe:animate-draw print:animate-none"
      />
      {/* Tête de lecture : un tiret de longueur nulle à bouts ronds donne un point. */}
      <path
        d={PULSE_PATH}
        pathLength={1}
        strokeWidth="22"
        strokeLinecap="round"
        className="stroke-paper opacity-0 [stroke-dasharray:0.0001_2] motion-safe:animate-trace print:animate-none"
      />
    </>
  )
}

/** Stock qui baisse marche après marche, puis sa prévision jusqu'à la rupture. */
function Stock() {
  return (
    <>
      <path d="M60 300H590" strokeWidth="3" className="stroke-outline-strong" />
      <path
        d="M60 84H120V112H180V130H240V166H300V188H360V214"
        pathLength={1}
        strokeWidth="7"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="stroke-primary [stroke-dasharray:1] motion-safe:animate-draw print:animate-none"
      />
      {[0, 1, 2, 3, 4, 5, 6].map((step) => (
        <circle
          key={step}
          cx={384 + step * 26}
          cy={221 + step * 11}
          r="4.5"
          style={{ '--delay': `${1900 + step * 90}ms` } as CSSProperties}
          className="origin-center fill-primary transform-fill motion-safe:animate-appear print:animate-none"
        />
      ))}
      <circle
        cx="566"
        cy="300"
        r="13"
        style={{ '--delay': '2600ms' } as CSSProperties}
        className="origin-center fill-skin transform-fill motion-safe:animate-appear print:animate-none"
      />
      <text x="140" y="92" className="fill-on-surface text-headline-md font-semibold">
        Stock
      </text>
      <text x="430" y="212" className="fill-on-surface text-headline-md font-semibold">
        Prévision
      </text>
    </>
  )
}

const MUTANTS_PER_ROW = 14

/** Une bestiole par mutant ; chacune est éliminée et remplacée par une pastille verte. */
function Mutants({ count }: { count: number }) {
  const mutants = Array.from({ length: count }, (_, index) => {
    const column = index % MUTANTS_PER_ROW
    const row = Math.floor(index / MUTANTS_PER_ROW)
    // 37 est premier avec 70 : les éliminations sautent d'un bout à l'autre de la grille, sans hasard.
    const delay = { '--delay': `${500 + ((index * 37) % count) * 32}ms` } as CSSProperties
    return (
      <g key={index} transform={`translate(${60 + column * 40} ${62 + row * 46})`}>
        <circle
          r="9"
          style={delay}
          className="origin-center fill-primary transform-fill motion-safe:animate-appear print:animate-none"
        />
        <g
          style={delay}
          className="origin-center opacity-0 transform-fill motion-safe:animate-vanish print:animate-none"
        >
          <path d="M-15 -9L15 9M-15 9L15 -9M-16 0H16" strokeWidth="3" strokeLinecap="round" className="stroke-skin" />
          <ellipse rx="8" ry="11" className="fill-skin" />
        </g>
      </g>
    )
  })

  return (
    <>
      {mutants}
      <text x="51" y="320" className="fill-on-surface text-headline-md font-semibold">
        {count} mutants sur {count} éliminés
      </text>
    </>
  )
}

/** Occupation d'une journée, une ligne par salle ou matériel ; un créneau qui en chevauche un autre est refusé. */
const slotRows = [
  [{ x: 60, width: 130 }, { x: 330, width: 170 }],
  [{ x: 170, width: 200 }],
  [{ x: 60, width: 80 }, { x: 260, width: 110 }, { x: 440, width: 140 }],
  [{ x: 220, width: 260 }],
]

function Slots() {
  return (
    <>
      <path d="M60 40V320M190 40V320M320 40V320M450 40V320M580 40V320" strokeWidth="2" className="stroke-outline-strong/50" />
      {slotRows.map((row, rowIndex) =>
        row.map((slot, index) => (
          <rect
            key={slot.x}
            x={slot.x}
            y={56 + rowIndex * 64}
            width={slot.width}
            height="44"
            rx="8"
            style={{ '--delay': `${rowIndex * 220 + index * 160}ms` } as CSSProperties}
            className="origin-left fill-primary transform-fill motion-safe:animate-bar print:animate-none"
          />
        )),
      )}
      {/* La demande refusée : elle chevauche le créneau de la deuxième ligne. */}
      <g
        style={{ '--delay': '1500ms' } as CSSProperties}
        className="origin-center transform-fill motion-safe:animate-appear print:animate-none"
      >
        <rect
          x="310"
          y="112"
          width="180"
          height="60"
          rx="8"
          strokeWidth="5"
          strokeDasharray="12 9"
          className="fill-shirt/70 stroke-skin"
        />
        <path d="M388 130L412 154M412 130L388 154" strokeWidth="7" strokeLinecap="round" className="stroke-skin" />
      </g>
    </>
  )
}

function Drawing({ drawing }: { drawing: ProjectDrawing }) {
  switch (drawing.kind) {
    case 'pulse':
      return <Pulse />
    case 'stock':
      return <Stock />
    case 'mutants':
      return <Mutants count={drawing.count} />
    case 'slots':
      return <Slots />
  }
}

type ProjectVisualProps = {
  drawing: ProjectDrawing
}

/**
 * Dessin décoratif d'un projet sans capture : il se joue une fois à son arrivée à l'écran,
 * puis de nouveau à chaque passage de la souris. Image finale fixe avec « réduire les animations ».
 */
export function ProjectVisual({ drawing }: ProjectVisualProps) {
  const { ref, isInView } = useInView<HTMLDivElement>(0.5)
  const [replayCount, setReplayCount] = useState(0)

  return (
    <div
      ref={ref}
      aria-hidden="true"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setReplayCount((count) => count + 1)
      }}
      className={`h-full w-full bg-shirt ${isInView ? '[--play:running]' : '[--play:paused]'}`}
    >
      {/* Changer la clé remonte le dessin, ce qui relance ses animations. */}
      <svg key={replayCount} viewBox="0 0 640 360" fill="none" className="h-full w-full">
        <Drawing drawing={drawing} />
      </svg>
    </div>
  )
}
