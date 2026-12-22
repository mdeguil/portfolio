import type { ReactNode } from 'react'
import type { AgentStep, Passion, passions as passionsData } from '../data/portfolio.ts'
import { AgentRelay } from './AgentRelay.tsx'
import { LoopMaker } from './LoopMaker.tsx'
import { Reveal } from './Reveal.tsx'
import { RunnerGame } from './RunnerGame.tsx'
import { Section } from './Section.tsx'

type PassionBlockProps = {
  passion: Passion
  children: ReactNode
}

/** Une passion : quelques mots, puis de quoi l'essayer. */
function PassionBlock({ passion, children }: PassionBlockProps) {
  const isExternal = passion.link?.href.startsWith('http')

  return (
    <article className="flex h-full flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h3 className="text-headline-lg font-extrabold">{passion.title}</h3>
        <p className="max-w-2xl text-body-md text-pretty text-on-surface-muted">
          {passion.description}
          {passion.link && (
            <>
              {' '}
              <a
                href={passion.link.href}
                {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
                className="font-bold text-primary underline decoration-2 underline-offset-4 transition-[text-decoration-thickness] duration-150 ease-out hover:decoration-4"
              >
                {passion.link.label}
              </a>
            </>
          )}
        </p>
      </div>
      {children}
    </article>
  )
}

type PassionsProps = {
  passions: typeof passionsData
  agentRun: AgentStep[]
}

export function Passions({ passions, agentRun }: PassionsProps) {
  return (
    <Section id="passions" title="Passions" tone="skin">
      <Reveal>
        <PassionBlock passion={passions.games}>
          <RunnerGame />
        </PassionBlock>
      </Reveal>

      <div className="grid gap-12 pt-4 lg:grid-cols-2 lg:gap-8">
        <Reveal className="h-full">
          <PassionBlock passion={passions.music}>
            <LoopMaker />
          </PassionBlock>
        </Reveal>
        <Reveal delay={1} className="h-full">
          <PassionBlock passion={passions.agents}>
            <AgentRelay steps={agentRun} />
          </PassionBlock>
        </Reveal>
      </div>
    </Section>
  )
}
