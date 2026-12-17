import type { Profile } from '../data/portfolio.ts'
import { Section } from './Section.tsx'
import { SocialLinks } from './SocialLinks.tsx'

type ContactProps = {
  profile: Profile
}

export function Contact({ profile }: ContactProps) {
  return (
    <Section id="contact" title="Contact" spacing="contact">
      <p className="max-w-2xl text-body-md text-on-surface-muted md:text-body-lg">
        {profile.contactPitch}
      </p>

      <div>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex min-h-11 items-center text-headline-md break-all text-primary underline decoration-outline-strong underline-offset-4 transition-opacity duration-150 ease-out hover:opacity-80 md:text-headline-lg md:break-normal md:underline-offset-8"
        >
          {profile.email}
        </a>
      </div>

      <div className="pt-1 md:pt-2">
        <SocialLinks
          githubUrl={profile.githubUrl}
          linkedinUrl={profile.linkedinUrl}
          variant="boxed"
        />
      </div>
    </Section>
  )
}
