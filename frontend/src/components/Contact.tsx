import type { Profile } from '../data/portfolio.ts'
import { CopyButton } from './CopyButton.tsx'
import { Section } from './Section.tsx'
import { SocialLinks } from './SocialLinks.tsx'

type ContactProps = {
  profile: Profile
}

export function Contact({ profile }: ContactProps) {
  return (
    <Section id="contact" title="Contact" tone="brand">
      <div className="flex flex-col gap-6">
        <p className="max-w-xl text-body-md text-pretty text-on-surface-muted md:text-body-lg">{profile.contactPitch}</p>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex min-h-11 items-center self-start text-email font-semibold underline decoration-outline-strong decoration-2 underline-offset-8 transition-colors duration-150 ease-out hover:decoration-current"
        >
          {profile.email}
        </a>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <CopyButton value={profile.email} />
        <SocialLinks githubUrl={profile.githubUrl} linkedinUrl={profile.linkedinUrl} />
      </div>
    </Section>
  )
}
