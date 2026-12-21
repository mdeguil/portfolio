import type { Profile } from '../data/portfolio.ts'
import { SocialLinks } from './SocialLinks.tsx'

const currentYear = new Date().getFullYear()

type FooterProps = {
  profile: Profile
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="relative isolate">
      {/* Collines en escalier, comme au crépuscule du haut de page : la partie se termine où elle a commencé. */}
      <div aria-hidden="true" className="h-24 print:hidden">
        <div className="h-full bg-hills-far [background-position:96px_bottom]" />
      </div>
      <div className="bg-hill-far">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between md:gap-6 md:px-8">
          <div className="flex flex-col gap-1">
            <p className="font-pixel text-pixel-sm text-on-surface uppercase">Merci d’avoir joué !</p>
            <p className="text-label-md text-on-surface-muted tabular-nums">
              © {currentYear} {profile.name}. Tous droits réservés.
            </p>
          </div>
          <SocialLinks githubUrl={profile.githubUrl} linkedinUrl={profile.linkedinUrl} variant="plain" />
        </div>
      </div>
    </footer>
  )
}
