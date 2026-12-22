import { useId, useRef } from 'react'
import bodyImage from '../assets/portrait/corps.webp'
import headImage from '../assets/portrait/tete.webp'
import { useGaze } from '../hooks/useGaze.ts'

type PortraitCrop = 'bust' | 'peek'

type LivingPortraitProps = {
  /** `bust` : jusqu'au milieu du t-shirt. `peek` : coupé juste sous les yeux. */
  crop: PortraitCrop
  /** Description de l'image. Sans elle, le portrait est décoratif et masqué aux lecteurs d'écran. */
  alt?: string
  className?: string
}

const viewBoxes: Record<PortraitCrop, string> = {
  bust: '110 40 1050 1000',
  peek: '290 40 640 515',
}

// Coordonnées dans l'image de 1280 × 1280 : contour de l'œil, paupière et cils de l'œil fermé, centre de l'iris.
const eyes = [
  {
    id: 'gauche',
    opening:
      'M435.4 490.0C437.8 489.0 445.1 485.5 450.0 483.8C454.9 482.1 460.0 480.8 465.0 479.6C470.0 478.4 473.2 477.3 480.0 476.6C486.8 475.9 498.5 475.1 506.0 475.6C513.5 476.1 518.7 477.4 525.0 479.6C531.3 481.8 538.4 485.7 543.8 488.8C549.2 491.9 553.6 495.2 557.5 498.4C561.4 501.6 565.7 506.6 567.3 508.2C565.7 511.3 559.4 523.8 557.8 526.9C552.3 527.0 533.2 527.0 525.0 527.3C516.8 527.6 515.0 528.4 508.8 528.6C502.6 528.8 494.0 529.0 487.5 528.3C481.0 527.6 475.2 526.8 470.0 524.4C464.8 522.0 462.1 519.5 456.3 513.8C450.5 508.1 438.9 494.0 435.4 490.0Z',
    lid: 'M417.0 486.0C420.3 484.8 429.5 481.0 437.0 478.5C444.5 476.0 453.7 473.1 462.0 471.2C470.3 469.3 479.7 468.1 487.0 467.4C494.3 466.7 499.6 466.7 506.0 467.2C512.4 467.7 519.0 468.6 525.4 470.3C531.8 472.0 539.3 474.4 544.6 477.3C549.9 480.2 553.0 482.6 557.2 487.8C561.4 493.0 567.9 505.1 570.0 508.5C568.1 511.9 560.5 525.2 558.6 528.6C552.2 528.9 531.9 530.0 520.0 530.5C508.1 531.0 496.3 531.8 487.5 531.4C478.7 531.0 473.4 530.7 467.0 528.4C460.6 526.1 455.2 521.9 449.0 517.4C442.8 512.9 435.3 506.7 430.0 501.5C424.7 496.3 419.2 488.6 417.0 486.0Z',
    closedLash: 'M419 489C432 507 462 526 506 527C536 527.5 557 520 568 509C556 526 536 535 506 535C460 534 430 513 419 489Z',
    iris: 'translate(509.5 498)',
  },
  {
    id: 'droit',
    opening:
      'M668.0 518.0C672.2 513.1 686.4 494.5 693.0 488.6C699.6 482.7 702.0 484.1 707.5 482.6C713.0 481.1 720.6 479.9 726.0 479.4C731.4 478.9 734.2 478.9 740.0 479.4C745.8 479.9 754.8 481.0 761.0 482.3C767.2 483.6 772.2 485.5 777.5 487.4C782.8 489.3 790.4 492.7 793.0 493.8C791.2 496.3 786.2 504.3 782.5 508.8C778.8 513.3 775.2 518.2 771.0 521.0C766.8 523.8 764.2 524.4 757.5 525.8C750.8 527.2 740.6 528.6 731.0 529.2C721.4 529.8 708.7 529.7 700.0 529.6C691.3 529.5 684.1 530.7 678.8 528.8C673.5 526.9 669.8 519.8 668.0 518.0Z',
    lid: 'M656.5 512.0C658.6 509.2 664.8 499.5 669.0 495.0C673.2 490.5 676.2 488.2 681.5 484.8C686.8 481.4 693.1 477.2 700.5 474.5C707.9 471.8 718.6 469.8 726.0 468.8C733.4 467.9 738.7 468.1 745.0 468.8C751.3 469.5 756.7 470.7 764.0 472.8C771.3 474.9 781.1 478.5 789.0 481.4C796.9 484.3 807.8 488.7 811.5 490.2C807.9 493.7 796.1 504.8 790.0 511.0C783.9 517.2 782.1 524.2 774.6 527.6C767.1 531.0 756.2 530.6 745.0 531.4C733.8 532.2 719.2 532.6 707.5 532.6C695.8 532.6 682.2 533.8 675.0 531.4C667.8 529.0 667.6 521.2 664.5 518.0C661.4 514.8 657.8 513.0 656.5 512.0Z',
    closedLash: 'M808 491C796 509 766 527 722 528C692 528.5 671 522 659 512C671 528 692 536 722 536C768 535 798 515 808 491Z',
    iris: 'translate(721.5 498.5)',
  },
]

/** Iris redessiné d'après l'illustration, centré sur (0, 0). */
function Iris({ clipId }: { clipId: string }) {
  return (
    <g clipPath={`url(#${clipId})`}>
      <ellipse rx="30.5" ry="31.5" fill="#1b3329" />
      <ellipse rx="29" ry="30" fill="#66ab88" />
      <path d="M-32 -33H32V-8C12 -12 2 -12 -8 -8L-32 0Z" fill="#234234" />
      <path d="M-9 -33H14.5V-10C14.5 4 8 12 2.5 12S-9 4 -9 -10Z" fill="#182c24" />
      <path d="M15.5 -33V-3C20 0 26 3 32 3V-33Z" fill="#fdfdfc" />
      <ellipse cx="-20" cy="13" rx="6" ry="3" fill="#fdfdfc" />
    </g>
  )
}

/**
 * Portrait illustré qui suit le visiteur du regard, penche légèrement la tête et cligne des yeux.
 * La tête et le t-shirt sont deux images superposées ; seuls les yeux sont redessinés en SVG.
 */
export function LivingPortrait({ crop, alt, className = '' }: LivingPortraitProps) {
  const ref = useRef<SVGSVGElement>(null)
  const id = useId()
  useGaze(ref)

  return (
    <svg
      ref={ref}
      viewBox={viewBoxes[crop]}
      role={alt ? 'img' : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
      className={`group/portrait block overflow-visible ${className}`}
    >
      <defs>
        <clipPath id={`${id}-iris`}>
          <ellipse rx="30.5" ry="31.5" />
        </clipPath>
        <linearGradient id={`${id}-ombre`} x1="0" y1="476" x2="0" y2="502" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#b9bbc6" />
          <stop offset="1" stopColor="#fdfdfc" />
        </linearGradient>
        {eyes.map((eye) => (
          <clipPath key={eye.id} id={`${id}-${eye.id}`}>
            <path d={eye.opening} />
          </clipPath>
        ))}
      </defs>

      {/* La tête pivote à la base du cou, derrière le col du t-shirt. */}
      <g className="origin-[640px_940px] transform-[rotate(calc(var(--gaze-x,0)*3deg))] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out">
        <image href={headImage} width="1280" height="1280" />
        {eyes.map((eye) => (
          <g key={eye.id} clipPath={`url(#${id}-${eye.id})`}>
            <path d={eye.opening} fill={`url(#${id}-ombre)`} />
            <g transform={eye.iris}>
              <g className="transform-[translate(calc(var(--gaze-x,0)*17px),calc(var(--gaze-y,0)*8px))] motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out">
                <Iris clipId={`${id}-iris`} />
              </g>
            </g>
          </g>
        ))}
        {/* Yeux fermés, affichés le temps d'un clignement : la peau recouvre l'œil et les cils du haut. */}
        <g className="opacity-0 transition-opacity duration-75 group-data-blink/portrait:opacity-100">
          {eyes.map((eye) => (
            <g key={eye.id}>
              <path d={eye.lid} fill="#dcb095" />
              <path d={eye.closedLash} fill="#140f0b" />
            </g>
          ))}
        </g>
      </g>
      <image href={bodyImage} width="1280" height="1280" />
    </svg>
  )
}
