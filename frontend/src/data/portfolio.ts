// Contenu du portfolio, tiré des dépôts GitHub de mdeguil, de l'ancien portfolio de BTS
// et des informations données par Matéo.
// TODO avant la mise en ligne :
// - années du BTS (2024 – 2026) et entrée à l'EPSI (2026) : déduites des stages, à confirmer ;
// - intitulé exact de la formation suivie à l'EPSI ;
// - photo et captures des projets.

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
  /** Libellé du lien `demoUrl` : « Démo » par défaut, « Site » pour un site de présentation. */
  demoLabel?: 'Démo' | 'Site'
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
  organization?: string
  location?: string
  description: string
}

export const profile: Profile = {
  name: 'Matéo DEGUIL',
  role: "Développeur d'applications",
  pitch:
    "Je conçois et développe des applications web, mobiles et métiers, de l'interface jusqu'à la base de données.",
  about:
    "Après un BTS SIO option SLAM (solutions logicielles et applications métiers) au lycée Élie Vinet, je poursuis ma formation à l'EPSI Bordeaux. Je développe des applications de toutes sortes : outils web et API, application Android, jeu vidéo avec Unity, scripts Python. En stage, j'ai conçu des applications métiers pour la CPAM de la Charente et pour La Smatis. À côté, je mène mes propres projets de bout en bout, comme Mura, un outil de gestion de projet que l'on installe sur son serveur. J'accorde une grande place à la qualité : tests, relecture du code et documentation.",
  facts: [
    { label: 'Formation actuelle', value: 'EPSI Bordeaux' },
    { label: 'Diplôme', value: 'BTS SIO option SLAM' },
    { label: 'Domaines', value: 'Web · Mobile · Logiciel' },
  ],
  contactPitch:
    'Vous cherchez un développeur motivé pour rejoindre votre équipe ou échanger sur un projet ? Écrivez-moi directement.',
  email: 'deguil.mateo@gmail.com',
  githubUrl: 'https://github.com/mdeguil',
  linkedinUrl: 'https://www.linkedin.com/in/mat%C3%A9o-deguil-82716432b/',
}

export const projects: Project[] = [
  {
    id: 'mura',
    title: 'Mura',
    description:
      "Outil de gestion de projet à installer sur son propre serveur : tâches, planning en Gantt, équipes, notifications par e-mail, interface en français et en anglais.",
    tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/mdeguil/mura',
    demoUrl: 'https://mura.novadev-studio.fr',
    demoLabel: 'Site',
  },
  {
    id: 'pulse',
    title: 'PULSE',
    description:
      "Application de coaching santé réalisée en équipe de cinq : défis, objectifs et suivi de progression, avec une API REST et une interface web.",
    tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    repoUrl: 'https://github.com/mdeguil/PULSE-Backend',
  },
  {
    id: 'echappee',
    title: 'Echappee',
    description:
      'Application Android qui génère des itinéraires touristiques personnalisés en Charente, appuyée sur sa propre API.',
    tags: ['Android', 'Java', 'Symfony', 'MySQL'],
    repoUrl: 'https://github.com/mdeguil/Echappee',
  },
  {
    id: 'nutrix',
    title: 'NUTRIX',
    description:
      "API de planification alimentaire pour un habitat isolé : besoins nutritionnels de l'équipage, autonomie des stocks, prévisions et planning des repas.",
    tags: ['PHP', 'Symfony', 'API Platform', 'JWT'],
  },
  {
    id: 'first-game',
    title: 'FirstGame',
    description:
      "Jeu de plateforme en 2D pour découvrir Unity et le C# : déplacements, ennemis, objets à ramasser et points de sauvegarde.",
    tags: ['C#', 'Unity'],
    repoUrl: 'https://github.com/mdeguil/FirstGame',
  },
  {
    id: 'file-manager',
    title: 'File Manager',
    description:
      "Exercice de refactorisation d'un gestionnaire de fichiers en console fourni non testable : tests unitaires, couverture de code et tests de mutation (70 mutants, tous éliminés).",
    tags: ['Python', 'pytest', 'cosmic-ray'],
    repoUrl: 'https://github.com/mdeguil/fmgr',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'langages',
    title: 'Langages',
    skills: ['Java', 'TypeScript', 'PHP', 'Python', 'C#', 'SQL'],
  },
  {
    id: 'frameworks-plateformes',
    title: 'Frameworks et plateformes',
    skills: ['Spring Boot', 'React', 'Symfony', 'API Platform', 'Node.js / Express', 'Android', 'Unity'],
  },
  {
    id: 'outils',
    title: 'Outils',
    skills: ['Git & GitHub', 'GitHub Actions', 'Docker', 'PostgreSQL', 'MySQL', 'JUnit', 'Vitest', 'pytest'],
  },
]

/** Du plus récent au plus ancien : la première entrée est mise en avant. */
export const timeline: TimelineEntry[] = [
  {
    id: 'epsi',
    period: 'Depuis 2026',
    title: 'Formation en informatique',
    organization: 'EPSI',
    location: 'Bordeaux',
    description:
      "Projets menés en équipe sur des cas concrets, comme l'application de coaching santé PULSE.",
  },
  {
    id: 'stage-smatis',
    period: 'Janv. – févr. 2026',
    title: 'Stage de développement (BTS SIO, 2e année)',
    organization: 'La Smatis',
    location: 'Angoulême',
    description:
      "Application web de gestion des appels à venir (adhérents et prospects) et des horaires des services, avec tableau de bord statistique et export Excel, puis ajout de la vidéo au fil d'actualités.",
  },
  {
    id: 'stage-cpam',
    period: 'Mai – juin 2025',
    title: 'Stage de développement (BTS SIO, 1re année)',
    organization: 'CPAM de la Charente',
    location: 'Angoulême',
    description:
      'Application de gestion des ordres de mission : formulaire de demande, gestion des rôles, génération de documents PDF et recherche des communes par API REST.',
  },
  {
    id: 'bts-sio',
    period: '2024 – 2026',
    title: 'BTS SIO option SLAM',
    organization: 'Lycée Élie Vinet',
    location: 'Barbezieux',
    description:
      'Solutions logicielles et applications métiers : développement web et mobile, bases de données, gestion de projet.',
  },
]
