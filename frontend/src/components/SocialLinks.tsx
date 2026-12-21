import { GitHubIcon } from './icons/GitHubIcon.tsx'
import { LinkedInIcon } from './icons/LinkedInIcon.tsx'

type SocialLinksVariant = 'boxed' | 'plain'

type SocialLinksProps = {
  githubUrl: string
  linkedinUrl: string
  variant: SocialLinksVariant
}

const listClasses: Record<SocialLinksVariant, string> = {
  boxed: 'gap-5',
  plain: 'gap-1 md:gap-3',
}

const linkClasses: Record<SocialLinksVariant, string> = {
  boxed: 'h-12 w-12 bg-surface-panel text-on-surface pixel-border hover:text-primary',
  plain: 'h-11 w-11 text-on-surface-muted hover:text-primary',
}

export function SocialLinks({ githubUrl, linkedinUrl, variant }: SocialLinksProps) {
  const links = [
    { label: 'Profil GitHub', href: githubUrl, Icon: GitHubIcon },
    { label: 'Profil LinkedIn', href: linkedinUrl, Icon: LinkedInIcon },
  ]

  return (
    <ul className={`flex items-center ${listClasses[variant]}`}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`inline-flex items-center justify-center transition-colors duration-100 ${linkClasses[variant]}`}
          >
            <Icon className="h-5 w-5" />
          </a>
        </li>
      ))}
    </ul>
  )
}
