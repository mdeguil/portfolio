import type { Profile } from '../data/portfolio.ts'
import { useInView } from '../hooks/useInView.ts'
import { CopyButton } from './CopyButton.tsx'
import { Reveal } from './Reveal.tsx'
import { Section } from './Section.tsx'
import { SocialLinks } from './SocialLinks.tsx'
import { StreamText } from './StreamText.tsx'

type ContactProps = {
  profile: Profile
}

export function Contact({ profile }: ContactProps) {
  const pitch = useInView<HTMLParagraphElement>()

  return (
    <Section id="contact" title="Contact" prompt="Comment te contacter ?">
      <Reveal className="flex flex-col gap-8">
        {/* L'invitation s'écrit comme une réponse quand elle arrive à l'écran. */}
        <p ref={pitch.ref} className="max-w-2xl text-body-lg text-pretty text-on-surface-muted">
          <StreamText text={profile.contactPitch} isActive={pitch.isInView} />
        </p>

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
