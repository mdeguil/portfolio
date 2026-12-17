import type { Profile } from '../data/portfolio.ts'
import { SocialLinks } from './SocialLinks.tsx'

const currentYear = new Date().getFullYear()

type FooterProps = {
  profile: Profile
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="border-t border-outline">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-6 md:gap-6 md:px-8 md:py-8">
        <p className="text-label-sm text-on-surface-muted tabular-nums md:text-label-md">
          © {currentYear} {profile.name}. Tous droits réservés.
        </p>
        <SocialLinks
          githubUrl={profile.githubUrl}
          linkedinUrl={profile.linkedinUrl}
          variant="plain"
        />
      </div>
    </footer>
  )
}
