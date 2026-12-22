// Contenu du portfolio, tiré des dépôts GitHub de mdeguil, de l'ancien portfolio de BTS
// et des informations données par Matéo.
// Images : portrait et captures repris de l'ancien portfolio de BTS et du site de Mura.
// TODO : captures de PULSE et de NUTRIX (un dessin animé les illustre en attendant).
// TODO : confirmer les mois de début et de fin des formations (rentrée de septembre et fin en juin supposées),
//        qui placent les barres de la frise.

import echappeeImage from '../assets/projets/echappee.webp'
import firstGameImage from '../assets/projets/firstgame.webp'
import muraImage from '../assets/projets/mura.webp'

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
  /** Description du portrait illustré (voir `LivingPortrait`). */
  portraitAlt: string
}

/** Dessin animé qui illustre un projet sans capture. */
export type ProjectDrawing =
  | { kind: 'pulse' }
  | { kind: 'stock' }
  /** Une pastille par mutant, tous éliminés. */
  | { kind: 'mutants'; count: number }

export type Project = {
  id: string
  title: string
  description: string
  /** Technologies affichées sur la carte. */
  tags: string[]
  /** Autres compétences utilisées (constatées dans le dépôt), pour relier la section Compétences aux projets. */
  otherSkills?: string[]
  repoUrl?: string
  demoUrl?: string
  /** Libellé du lien `demoUrl` : « Démo » par défaut, « Site » pour un site de présentation. */
  demoLabel?: 'Démo' | 'Site'
  image?: ImageAsset
  /** Utilisé quand il n'y a pas d'`image`. Sans l'un ni l'autre, un encart avec le titre est affiché. */
  drawing?: ProjectDrawing
}

export type SkillGroup = {
  id: string
  title: string
  skills: string[]
}

export type TimelineEntry = {
  id: string
  kind: 'formation' | 'stage'
  period: string
  /** Premier et dernier mois (`AAAA-MM`), pour la frise. Sans `end`, la période est en cours. */
  start: string
  end?: string
  title: string
  organization?: string
  location?: string
  description: string
}

export const profile: Profile = {
  name: 'Matéo DEGUIL',
  role: 'Développeur full-stack',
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
  portraitAlt: 'Portrait illustré de Matéo DEGUIL',
}

export const projects: Project[] = [
  {
    id: 'mura',
    title: 'Mura',
    description:
      "Outil de gestion de projet à installer sur son propre serveur : tâches, planning en Gantt, équipes, notifications par e-mail, interface en français et en anglais.",
    tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker'],
    otherSkills: ['TypeScript', 'SQL', 'Git & GitHub', 'GitHub Actions', 'JUnit', 'Vitest'],
    repoUrl: 'https://github.com/mdeguil/mura',
    demoUrl: 'https://mura.novadev-studio.fr',
    demoLabel: 'Site',
    image: { src: muraImage, alt: 'Tableau des tâches de Mura, classées par statut' },
  },
  {
    id: 'pulse',
    title: 'PULSE',
    description:
      "Application de coaching santé réalisée en équipe de cinq : défis, objectifs et suivi de progression, avec une API REST et une interface web.",
    tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    otherSkills: ['SQL', 'Git & GitHub', 'JUnit'],
    repoUrl: 'https://github.com/mdeguil/PULSE-Backend',
    drawing: { kind: 'pulse' },
  },
  {
    id: 'echappee',
    title: 'Echappee',
    description:
      'Application Android qui génère des itinéraires touristiques personnalisés en Charente, appuyée sur sa propre API.',
    tags: ['Android', 'Java', 'Symfony', 'MySQL'],
    otherSkills: ['SQL', 'Git & GitHub'],
    repoUrl: 'https://github.com/mdeguil/Echappee',
    image: {
      src: echappeeImage,
      alt: "Trois écrans d'Echappee : liste des lieux, création d'un itinéraire et itinéraire tracé sur la carte",
    },
  },
  {
    id: 'nutrix',
    title: 'NUTRIX',
    description:
      "API de planification alimentaire pour un habitat isolé : besoins nutritionnels de l'équipage, autonomie des stocks, prévisions et planning des repas.",
    tags: ['PHP', 'Symfony', 'API Platform', 'JWT'],
    drawing: { kind: 'stock' },
  },
  {
    id: 'first-game',
    title: 'FirstGame',
    description:
      "Jeu de plateforme en 2D pour découvrir Unity et le C# : déplacements, ennemis, objets à ramasser et points de sauvegarde.",
    tags: ['C#', 'Unity'],
    otherSkills: ['Git & GitHub'],
    repoUrl: 'https://github.com/mdeguil/FirstGame',
    image: { src: firstGameImage, alt: 'Niveau de FirstGame : le personnage entre un drapeau et une porte' },
  },
  {
    id: 'file-manager',
    title: 'File Manager',
    description:
      "Exercice de refactorisation d'un gestionnaire de fichiers en console fourni non testable : tests unitaires, couverture de code et tests de mutation (70 mutants, tous éliminés).",
    tags: ['Python', 'pytest', 'cosmic-ray'],
    otherSkills: ['Git & GitHub'],
    repoUrl: 'https://github.com/mdeguil/fmgr',
    drawing: { kind: 'mutants', count: 70 },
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
    kind: 'formation',
    period: 'Depuis 2026',
    start: '2026-09',
    title: "Bachelor Concepteur Développeur d'Applications",
    organization: 'EPSI',
    location: 'Bordeaux',
    description:
      "Projets menés en équipe sur des cas concrets, comme l'application de coaching santé PULSE.",
  },
  {
    id: 'stage-smatis',
    kind: 'stage',
    period: 'Janv. – févr. 2026',
    start: '2026-01',
    end: '2026-02',
    title: 'Stage de développement (BTS SIO, 2e année)',
    organization: 'La Smatis',
    location: 'Angoulême',
    description:
      "Application web de gestion des appels à venir (adhérents et prospects) et des horaires des services, avec tableau de bord statistique et export Excel, puis ajout de la vidéo au fil d'actualités.",
  },
  {
    id: 'stage-cpam',
    kind: 'stage',
    period: 'Mai – juin 2025',
    start: '2025-05',
    end: '2025-06',
    title: 'Stage de développement (BTS SIO, 1re année)',
    organization: 'CPAM de la Charente',
    location: 'Angoulême',
    description:
      'Application de gestion des ordres de mission : formulaire de demande, gestion des rôles, génération de documents PDF et recherche des communes par API REST.',
  },
  {
    id: 'bts-sio',
    kind: 'formation',
    period: '2024 – 2026',
    start: '2024-09',
    end: '2026-06',
    title: 'BTS SIO option SLAM',
    organization: 'Lycée Élie Vinet',
    location: 'Barbezieux',
    description:
      'Solutions logicielles et applications métiers : développement web et mobile, bases de données, gestion de projet.',
  },
]
