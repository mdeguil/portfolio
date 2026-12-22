import { GitHubIcon } from './icons/GitHubIcon.tsx'
import { LinkedInIcon } from './icons/LinkedInIcon.tsx'

type SocialLinksProps = {
  githubUrl: string
  linkedinUrl: string
}

export function SocialLinks({ githubUrl, linkedinUrl }: SocialLinksProps) {
  const links = [
    { label: 'Profil GitHub', href: githubUrl, Icon: GitHubIcon },
    { label: 'Profil LinkedIn', href: linkedinUrl, Icon: LinkedInIcon },
  ]

  return (
    <ul className="flex items-center gap-3">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-outline-strong transition-colors duration-150 ease-out hover:bg-primary hover:text-on-primary"
          >
            <Icon className="h-5 w-5" />
          </a>
        </li>
      ))}
    </ul>
  )
}
