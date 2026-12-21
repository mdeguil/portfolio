import type { Profile } from '../data/portfolio.ts'
import { CopyButton } from './CopyButton.tsx'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'
import { SocialLinks } from './SocialLinks.tsx'

type ContactProps = {
  profile: Profile
}

export function Contact({ profile }: ContactProps) {
  return (
    <Section id="contact" title="Contact" prompt="Comment te contacter ?">
      <Reveal className="flex flex-col gap-8">
        <p className="max-w-2xl text-body-lg text-pretty text-on-surface-muted">{profile.contactPitch}</p>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-11 items-center font-mono text-title-md break-all text-primary underline decoration-outline-strong decoration-2 underline-offset-[6px] transition-colors duration-150 ease-out hover:decoration-primary md:text-headline-md md:break-normal md:underline-offset-8"
          >
            {profile.email}
          </a>
          <div>
            <CopyButton value={profile.email} />
          </div>
        </div>

        <SocialLinks githubUrl={profile.githubUrl} linkedinUrl={profile.linkedinUrl} variant="boxed" />
      </Reveal>
    </Section>
  )
}
