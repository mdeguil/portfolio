// Contenu du portfolio.
// TODO : contenu FICTIF (sauf le nom) repris des maquettes Stitch (docs/maquettes/), à remplacer
// par les vraies informations avant toute mise en ligne.

export type ImageAsset = {
  src: string
  alt: string
}

export type Fact = {
  label: string
  value: string
}

export type Profile = {
  name: string
  role: string
  pitch: string
  about: string
  facts: Fact[]
  contactPitch: string
  email: string
  githubUrl: string
  linkedinUrl: string
  /** Sans photo, un rond avec les initiales est affiché. */
  photo?: ImageAsset
}

export type Project = {
  id: string
  title: string
  description: string
  tags: string[]
  repoUrl?: string
  demoUrl?: string
  /** Sans image, un encart avec le titre du projet est affiché. */
  image?: ImageAsset
}

export type SkillGroup = {
  id: string
  title: string
  skills: string[]
}

export type TimelineEntry = {
  id: string
  period: string
  title: string
  organization: string
  location: string
  description: string
}

export const profile: Profile = {
  name: 'Matéo DEGUIL',
  role: 'Développeur web full-stack · React / Node.js',
  pitch:
    "Je conçois et développe des applications web rapides, accessibles et maintenables, du front-end React jusqu'aux APIs Node.js.",
  about:
    "Passionné par l'architecture web moderne et le code propre, je transforme des besoins concrets en interfaces fluides et en services backend fiables. Après deux ans de formation pratique et d'expériences en agence et en studio, je maîtrise l'écosystème TypeScript de bout en bout et j'accorde une attention particulière à l'accessibilité ainsi qu'aux performances.",
  facts: [
    { label: 'Localisation', value: 'Lyon, France' },
    { label: 'Disponibilité', value: 'Immédiate' },
    { label: 'Recherche', value: 'CDI / Alternance Full-Stack' },
  ],
  contactPitch:
    'Vous cherchez un développeur motivé pour rejoindre votre équipe ou échanger sur un projet ? Écrivez-moi directement.',
  email: 'contact@example.fr',
  githubUrl: 'https://github.com/',
  linkedinUrl: 'https://www.linkedin.com/',
}

export const projects: Project[] = [
  {
    id: 'flowtask',
    title: 'FlowTask',
    description:
      'Application de gestion de tâches collaboratives en temps réel avec tableaux Kanban et notifications.',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    repoUrl: 'https://github.com/',
    demoUrl: 'https://flowtask.example.fr',
  },
  {
    id: 'meteopulse',
    title: 'MétéoPulse',
    description:
      'Tableau de bord météorologique interactif avec prévisions horaires, courbes thermiques et géolocalisation.',
    tags: ['React', 'Tailwind CSS', 'Vite', 'API REST'],
    repoUrl: 'https://github.com/',
    demoUrl: 'https://meteopulse.example.fr',
  },
  {
    id: 'devnotes',
    title: 'DevNotes',
    description:
      'Éditeur de notes techniques en Markdown avec coloration syntaxique, tags et recherche instantanée.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'SQLite'],
    repoUrl: 'https://github.com/',
    demoUrl: 'https://devnotes.example.fr',
  },
  {
    id: 'budgetclair',
    title: 'BudgetClair',
    description:
      'Outil de suivi de dépenses personnelles avec catégorisation automatique et bilans mensuels clairs.',
    tags: ['React', 'Node.js', 'Express', 'Tailwind CSS'],
    repoUrl: 'https://github.com/',
    demoUrl: 'https://budgetclair.example.fr',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'HTML5 / CSS3', 'JavaScript ES6+'],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'API REST', 'SQL'],
  },
  {
    id: 'outils',
    title: 'Outils',
    skills: ['Git & GitHub', 'Docker', 'Vite', 'Figma', 'VS Code', 'Jest'],
  },
]

/** Du plus récent au plus ancien : la première entrée est mise en avant. */
export const timeline: TimelineEntry[] = [
  {
    id: 'stage-confluence',
    period: '2025 – 2026',
    title: 'Développeur Full-Stack Junior (Stage)',
    organization: 'Studio Web Confluence',
    location: 'Lyon',
    description:
      "Développement de fonctionnalités React et maintenance d'APIs Node.js pour des applications clients PME.",
  },
  {
    id: 'rncp-cda',
    period: '2024 – 2025',
    title: "Titre RNCP Concepteur Développeur d'Applications",
    organization: 'Wild Code School',
    location: 'Lyon',
    description:
      'Formation intensive axée sur TypeScript, React, Node.js, bases de données SQL et méthodes agiles.',
  },
  {
    id: 'alternance-hexagone',
    period: '2023 – 2024',
    title: 'Intégrateur Web (Alternance)',
    organization: 'Agence Hexagone',
    location: 'Villeurbanne',
    description:
      'Intégration de maquettes responsives, optimisation des performances front-end et conformité WCAG.',
  },
  {
    id: 'dut-mmi',
    period: '2021 – 2023',
    title: "DUT Métiers du Multimédia et de l'Internet",
    organization: 'IUT Lyon 1',
    location: 'Villeurbanne',
    description:
      "Bases solides en développement web, algorithmique, design d'interface et gestion de projet numérique.",
  },
]
