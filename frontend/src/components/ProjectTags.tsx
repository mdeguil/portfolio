import { Chip } from './Chip.tsx'

type ProjectTagsProps = {
  tags: string[]
}

export function ProjectTags({ tags }: ProjectTagsProps) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <Chip label={tag} />
        </li>
      ))}
    </ul>
  )
}
