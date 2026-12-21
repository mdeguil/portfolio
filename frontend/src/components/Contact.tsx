import type { Profile } from '../data/portfolio.ts'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'
import { SocialLinks } from './SocialLinks.tsx'

type ContactProps = {
  profile: Profile
}

/** Contact : l'invitation à rejoindre la partie, avec l'e-mail en grand. */
export function Contact({ profile }: ContactProps) {
  return (
    <Section id="contact" title="Contact" kicker="Multijoueur">
      <Reveal className="flex flex-col gap-8 md:gap-10">
        <p className="max-w-2xl text-body-md text-pretty text-on-surface-muted md:text-body-lg">
          {profile.contactPitch}
        </p>

        <div>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-11 items-center font-display text-title-lg break-all text-primary underline decoration-4 underline-offset-8 [text-decoration-color:var(--color-outline)] transition-colors duration-100 hover:[text-decoration-color:var(--color-primary)] sm:text-headline-md md:text-headline-lg md:break-normal md:underline-offset-[12px]"
          >
            {profile.email}
          </a>
        </div>

        <SocialLinks githubUrl={profile.githubUrl} linkedinUrl={profile.linkedinUrl} variant="boxed" />
      </Reveal>
    </Section>
  )
}
