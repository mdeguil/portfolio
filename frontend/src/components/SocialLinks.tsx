import { GitHubIcon } from './icons/GitHubIcon.tsx'
import { LinkedInIcon } from './icons/LinkedInIcon.tsx'

type SocialLinksVariant = 'boxed' | 'plain'

type SocialLinksProps = {
  githubUrl: string
  linkedinUrl: string
  variant: SocialLinksVariant
}

const listClasses: Record<SocialLinksVariant, string> = {
  boxed: 'gap-3 md:gap-4',
  plain: 'gap-1 md:gap-3',
}

const linkClasses: Record<SocialLinksVariant, string> = {
  boxed:
    'border border-outline bg-surface-container text-on-surface hover:border-outline-strong hover:text-primary',
  plain: 'text-on-surface-muted hover:text-primary',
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
            className={`inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors duration-150 ease-out focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary ${linkClasses[variant]}`}
          >
            <Icon className="h-5 w-5" />
          </a>
        </li>
      ))}
    </ul>
  )
}
