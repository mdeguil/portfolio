import type { Profile } from '../data/portfolio.ts'
import { CopyButton } from './CopyButton.tsx'
import { LivingPortrait } from './LivingPortrait.tsx'
import { Section } from './Section.tsx'
import { SocialLinks } from './SocialLinks.tsx'

type ContactProps = {
  profile: Profile
}

export function Contact({ profile }: ContactProps) {
  return (
    <Section
      id="contact"
      title="Contact"
      tone="iris"
      footer={
        // Le portrait dépasse du pied de page, coupé sous les yeux, et regarde le lien survolé.
        // Sorti du flux seulement à partir de `lg:` : en dessous, il couvrirait l'adresse e-mail.
        <div className="mx-auto max-w-7xl overflow-clip px-5 md:px-8 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0">
          <LivingPortrait crop="peek" className="mx-auto w-56 md:w-72 lg:mr-0 lg:w-80 xl:w-96" />
        </div>
      }
    >
      <p className="max-w-xl text-body-md text-pretty md:text-body-lg">{profile.contactPitch}</p>

      <a
        href={`mailto:${profile.email}`}
        className="inline-flex min-h-11 items-center self-start text-email font-bold underline decoration-2 underline-offset-8 transition-[text-decoration-thickness] duration-150 ease-out hover:decoration-4"
      >
        {profile.email}
      </a>

      <div className="flex flex-wrap items-center gap-3 md:gap-4">
        <CopyButton value={profile.email} />
        <SocialLinks githubUrl={profile.githubUrl} linkedinUrl={profile.linkedinUrl} variant="boxed" />
      </div>
    </Section>
  )
}
