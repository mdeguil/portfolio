import type { Profile } from '../data/portfolio.ts'
import { Reveal } from './Reveal.tsx'
import { Row } from './Row.tsx'
import { Section } from './Section.tsx'

type AboutProps = {
  profile: Profile
}

export function About({ profile }: AboutProps) {
  const rows = [
    ...profile.traits.map(({ id, title, proof }) => ({ id, title, text: proof })),
    { id: 'hors-du-code', title: 'En dehors du code', text: profile.interests },
  ]

  return (
    <Section id="a-propos" title="À propos">
      <Reveal>
        <p className="max-w-3xl text-body-md text-pretty md:text-body-lg">{profile.about}</p>
      </Reveal>
      <ul className="flex flex-col gap-8">
        {rows.map((row) => (
          <li key={row.id}>
            <Reveal>
              <Row aside={<h3 className="text-title-md">{row.title}</h3>}>
                <p className="max-w-2xl text-body-md text-pretty text-on-surface-muted">{row.text}</p>
              </Row>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
