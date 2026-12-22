import type { CSSProperties } from 'react'
import type { Profile } from '../data/portfolio.ts'
import { useInView } from '../hooks/useInView.ts'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'
import { Traits } from './Traits.tsx'

type AboutProps = {
  profile: Profile
}

export function About({ profile }: AboutProps) {
  const { ref, isInView } = useInView<HTMLDivElement>(0.4)

  return (
    <Section id="a-propos" title="À propos" tone="shirt">
      <div className="grid items-start gap-12 md:grid-cols-[1.6fr_1fr] md:gap-20">
        <Reveal>
          <p className="max-w-2xl text-body-md text-pretty md:text-body-lg">{profile.about}</p>
        </Reveal>

        {/* La section est le t-shirt du portrait : les repères sont cousus dessus comme son étiquette (pointillés : la couture). */}
        <div ref={ref} className={isInView ? '[--play:running]' : '[--play:paused]'}>
          <dl
            style={{ '--delay': '200ms' } as CSSProperties}
            className="relative mx-auto flex max-w-xs origin-top rotate-2 flex-col gap-4 rounded-sm bg-paper px-6 pt-9 pb-6 text-ink before:absolute before:inset-x-4 before:top-3 before:border-t-2 before:border-dashed before:border-shirt motion-safe:animate-label-swing print:animate-none"
          >
            {profile.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-0.5">
                <dt className="text-label-sm text-shirt">{fact.label}</dt>
                <dd className="text-title-md">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <Traits traits={profile.traits} />
    </Section>
  )
}
