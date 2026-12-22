import type { Method, ReviewStep } from '../data/portfolio.ts'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'

const markerClasses: Record<ReviewStep['outcome'], string> = {
  ok: 'bg-primary',
  alert: 'border-3 border-alert bg-surface-container',
}

const textClasses: Record<ReviewStep['outcome'], string> = {
  ok: 'text-on-surface-muted',
  alert: 'text-on-surface',
}

type MethodSectionProps = {
  method: Method
}

/** Façon de travailler avec des agents IA, illustrée par un cas réel, étape par étape. */
export function MethodSection({ method }: MethodSectionProps) {
  return (
    <Section id="methode" title="Méthode" tone="tint">
      <Reveal>
        <p className="max-w-3xl text-body-md text-pretty md:text-body-lg">{method.description}</p>
      </Reveal>

      <Reveal className="flex flex-col gap-6 rounded-xl bg-surface-container p-5 md:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
          <h3 className="text-headline-md font-bold">{method.caseTitle}</h3>
          <a
            href={method.link.href}
            className="inline-flex min-h-11 items-center text-label-md underline decoration-outline-strong decoration-1 underline-offset-4 transition-colors duration-150 ease-out hover:decoration-current"
          >
            {method.link.label}
          </a>
        </div>
        <ol>
          {method.steps.map((step, index) => (
            <li
              // Déroulé fixe : une même étape peut revenir deux fois.
              key={index}
              className="relative grid grid-cols-[1.75rem_1fr] pb-5 before:absolute before:top-4 before:bottom-0 before:left-1.75 before:w-px before:-translate-x-1/2 before:bg-outline-strong last:pb-0 last:before:hidden md:grid-cols-[1.75rem_7rem_1fr]"
            >
              <span
                aria-hidden="true"
                className={`relative mt-1.5 h-3.5 w-3.5 rounded-full ${markerClasses[step.outcome]}`}
              />
              <span className="text-title-md">{step.stage}</span>
              <span className={`col-start-2 max-w-2xl text-body-md text-pretty md:col-start-3 ${textClasses[step.outcome]}`}>
                {step.text}
              </span>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  )
}
