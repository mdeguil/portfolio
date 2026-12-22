// Contenu du portfolio, tiré des dépôts GitHub de mdeguil, de l'ancien portfolio de BTS
// et des informations données par Matéo (centres d'intérêt, traits de caractère, projet phare).
// Les faits cités viennent des dépôts, relevés en décembre 2026 : jalons de Mura, mutants de File Manager, tickets de Réservations.
// Captures : Mura (`docs/screenshots` de son dépôt), Echappee et FirstGame (ancien portfolio de BTS). PULSE, NUTRIX et
// Réservations ont été lancés depuis leur dépôt en décembre 2026, avec des données de démonstration.
// File Manager n'a pas d'interface graphique : son image met en page la sortie réelle de pytest et de cosmic-ray.
// Espaces insécables (`\u00a0`) devant : ; ? ! pour ne jamais commencer une ligne par un signe.
// TODO : poste, missions et date de début de l'alternance au Groupe LILLET, pour lui donner sa ligne dans le parcours
//        et sur le planning de l'accueil.
// TODO : confirmer les mois de début et de fin des formations (rentrée de septembre et fin en juin supposées),
//        qui placent les barres du planning de l'accueil.

import echappeeImage from '../assets/projets/echappee.webp'
import fileManagerImage from '../assets/projets/file-manager.webp'
import firstGameImage from '../assets/projets/first-game.webp'
import muraImage from '../assets/projets/mura.webp'
import nutrixImage from '../assets/projets/nutrix.webp'
import pulseImage from '../assets/projets/pulse.webp'
import reservationsImage from '../assets/projets/reservations.webp'
import type { Accent } from '../utils/accentClasses.ts'

export type ImageAsset = {
  src: string
  alt: string
}

/** Trait de caractère, toujours appuyé sur un fait vérifiable. */
export type Trait = {
  id: string
  title: string
  proof: string
}

export type Profile = {
  name: string
  role: string
  pitch: string
  about: string
  traits: Trait[]
  /** Ce qui compte en dehors du code. */
  interests: string
  contactPitch: string
  email: string
  githubUrl: string
  linkedinUrl: string
}

/** Période au mois près, pour placer une barre sur le planning de l'accueil. */
export type Period = {
  /** Premier mois (`AAAA-MM`). */
  start: string
  /** Dernier mois inclus (`AAAA-MM`), même à venir. Absent si la période est en cours sans fin connue. */
  end?: string
  /** Période telle qu'elle est affichée. */
  period: string
}

export type Project = {
  id: string
  title: string
  /** Cadre du projet : personnel, en équipe, scolaire… Absent s'il n'est pas confirmé. */
  context?: string
  description: string
  /** Technologies affichées avec le projet. */
  tags: string[]
  /** Autres compétences utilisées (constatées dans le dépôt), pour relier la section Compétences aux projets. */
  otherSkills?: string[]
  repoUrl?: string
  demoUrl?: string
  /** Libellé du lien `demoUrl` : « Démo » par défaut, « Site » pour un site de présentation. */
  demoLabel?: 'Démo' | 'Site'
  /** Capture en 16:10. */
  image: ImageAsset
  /** Couleur du projet, inspirée de son interface. `teal` ou `violet` pour le premier, qui porte du texte blanc. */
  accent: Accent
  /** Place le projet sur le planning de l'accueil. À réserver aux projets dont les dates sont sûres. */
  schedule?: Period
}

/** Étape d'un changement de code relu par des agents. */
export type ReviewStep = {
  stage: 'Code' | 'Tests' | 'Relecture' | 'Commit'
  /** `alert` : un problème est trouvé, le travail repart en arrière. */
  outcome: 'ok' | 'alert'
  text: string
}

export type Method = {
  description: string
  link: { label: string; href: string }
  caseTitle: string
  steps: ReviewStep[]
}

export type SkillGroup = {
  id: string
  title: string
  skills: string[]
}

export type TimelineEntry = Period & {
  id: string
  kind: 'formation' | 'stage'
  title: string
  /** Libellé court, pour le planning de l'accueil. */
  shortTitle: string
  organization?: string
  location?: string
  description: string
}

export const profile: Profile = {
  name: 'Matéo DEGUIL',
  role: 'Développeur full-stack',
  pitch:
    "Étudiant à l'EPSI et en alternance au Groupe\u00a0LILLET, à Bordeaux, je conçois des applications web et mobiles, de l'interface à la base de données. Mon projet principal, Mura, est un outil de gestion de projet que l'on installe sur son propre serveur.",
  about:
    "J'ai découvert le C# en fabriquant un jeu de plateforme, et le métier avec un BTS SIO et deux stages à Angoulême, à la CPAM et à La Smatis. Je continue à l'EPSI Bordeaux, en alternance au Groupe\u00a0LILLET. Ce que je construis va d'une application Android à un outil web complet, et je mène mes projets personnels de bout en bout.",
  traits: [
    {
      id: 'exigeant',
      title: 'Exigeant',
      proof:
        "Des tests au vert ne me suffisent pas. Sur File Manager, un outil a glissé 70 erreurs dans le code pour vérifier qu'ils les voyaient\u00a0: toutes ont été trouvées.",
    },
    {
      id: 'perseverant',
      title: 'Persévérant',
      proof:
        "En mars 2026, Mura n'était qu'un schéma. Je l'ai repris en août, et chaque mois lui a apporté quelque chose\u00a0: les comptes, le planning, les équipes, les e-mails, puis l'anglais.",
    },
    {
      id: 'equipe',
      title: "Esprit d'équipe",
      proof:
        "PULSE s'est construit à cinq. Et en stage à la CPAM, j'ai défini le cahier des charges avec celles et ceux qui allaient s'en servir\u00a0: le service RH.",
    },
  ],
  interests: 'Les jeux vidéo et la musique.',
  contactPitch: 'Une question sur un projet, une idée à construire à plusieurs\u00a0? Écrivez-moi.',
  email: 'deguil.mateo@gmail.com',
  githubUrl: 'https://github.com/mdeguil',
  linkedinUrl: 'https://www.linkedin.com/in/mat%C3%A9o-deguil-82716432b/',
}

export const projects: Project[] = [
  {
    id: 'mura',
    title: 'Mura',
    context: 'Projet personnel',
    description:
      "Au départ, un tableau de tâches inspiré de Trello\u00a0; aujourd'hui, un outil complet à installer sur son propre serveur\u00a0: planning en Gantt, équipes, notifications par e-mail, interface en français et en anglais. Je le développe avec Claude Code.",
    tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker', 'Claude Code'],
    otherSkills: ['TypeScript', 'SQL', 'Git & GitHub', 'GitHub Actions', 'JUnit', 'Vitest'],
    repoUrl: 'https://github.com/mdeguil/mura',
    demoUrl: 'https://mura.novadev-studio.fr',
    demoLabel: 'Site',
    image: { src: muraImage, alt: "Planning d'un projet dans Mura, sous forme de diagramme de Gantt" },
    accent: 'teal',
    // Premiers schémas en mars, développement continu depuis août (historique du dépôt).
    schedule: { start: '2026-08', period: 'Depuis août 2026' },
  },
  {
    id: 'pulse',
    title: 'PULSE',
    context: "Projet d'équipe, EPSI",
    description:
      "Application de coaching santé réalisée à cinq\u00a0: défis, objectifs et suivi de progression. J'y ai surtout développé l'API.",
    tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    otherSkills: ['SQL', 'Git & GitHub', 'JUnit', 'Claude Code'],
    repoUrl: 'https://github.com/mdeguil/PULSE-Backend',
    image: { src: pulseImage, alt: 'Espace personnel de PULSE\u00a0: jours de suivi, objectifs et défis en cours' },
    accent: 'red',
  },
  {
    id: 'echappee',
    title: 'Echappee',
    context: 'Projet de BTS',
    description:
      'Application Android qui génère des itinéraires touristiques personnalisés en Charente, appuyée sur sa propre API.',
    tags: ['Android', 'Java', 'Symfony', 'MySQL'],
    otherSkills: ['SQL', 'Git & GitHub'],
    repoUrl: 'https://github.com/mdeguil/Echappee',
    image: {
      src: echappeeImage,
      alt: "Trois écrans d'Echappee\u00a0: liste des lieux, itinéraire tracé sur la carte et création d'un itinéraire",
    },
    accent: 'violet',
  },
  {
    id: 'reservations',
    title: 'Réservations',
    context: "Projet d'étude",
    description:
      "Réservation de salles et de matériel, avec trois rôles, des quotas et un historique que personne ne peut modifier. Développée avec Claude Code.",
    tags: ['Node.js / Express', 'TypeScript', 'React', 'Claude Code'],
    otherSkills: ['SQL', 'Git & GitHub', 'Vitest'],
    repoUrl: 'https://github.com/mdeguil/Cr-no',
    image: {
      src: reservationsImage,
      alt: "Choix d'un créneau dans Réservations\u00a0: les heures déjà prises sont hachurées, la demande est en jaune",
    },
    accent: 'yellow',
  },
  {
    id: 'nutrix',
    title: 'NUTRIX',
    context: "Projet d'équipe",
    description:
      "Planification alimentaire pour un habitat isolé\u00a0: besoins de l'équipage, autonomie des stocks, prévisions et repas. J'y ai surtout développé l'API.",
    tags: ['PHP', 'Symfony', 'API Platform', 'JWT'],
    image: { src: nutrixImage, alt: 'Prévisions de NUTRIX\u00a0: besoin de chaque aliment sur huit semaines, comparé au stock' },
    accent: 'green',
  },
  {
    id: 'file-manager',
    title: 'File Manager',
    context: 'Exercice de test',
    description:
      "Refactorisation d'un gestionnaire de fichiers en console, fourni non testable\u00a0: 74 tests, couverture complète et tests de mutation (70 mutants, tous éliminés).",
    tags: ['Python', 'pytest', 'cosmic-ray'],
    otherSkills: ['Git & GitHub'],
    repoUrl: 'https://github.com/mdeguil/fmgr',
    image: {
      src: fileManagerImage,
      alt: 'Résultat des tests de File Manager\u00a0: 74 tests réussis, 100\u00a0% du code couvert, aucun mutant survivant',
    },
    accent: 'slate',
  },
  {
    id: 'first-game',
    title: 'FirstGame',
    context: 'Projet personnel',
    description:
      "Jeu de plateforme en 2D pour découvrir Unity et le C#\u00a0: déplacements, ennemis, objets à ramasser et points de sauvegarde.",
    tags: ['C#', 'Unity'],
    otherSkills: ['Git & GitHub'],
    repoUrl: 'https://github.com/mdeguil/FirstGame',
    image: { src: firstGameImage, alt: 'Premier niveau de FirstGame, avec le personnage, un ennemi et la porte de sortie' },
    accent: 'orange',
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
    skills: ['Git & GitHub', 'GitHub Actions', 'Docker', 'PostgreSQL', 'MySQL', 'JUnit', 'Vitest', 'pytest', 'Claude Code'],
  },
]

export const method: Method = {
  description:
    "J'écris mes propres agents pour Claude Code, réunis dans un plugin\u00a0: un pour développer, un pour tester, un pour relire. Voici pourquoi le dernier est indispensable, avec une vraie faille du projet Réservations.",
  link: { label: 'Voir Réservations', href: '#projet-reservations' },
  caseTitle: "Une faille que les tests n'avaient pas vue",
  // Tickets T-03, T-08 et T-09 du projet Réservations, dans l'ordre de ses commits.
  steps: [
    { stage: 'Code', outcome: 'ok', text: "L'agent écrit la gestion des rôles." },
    { stage: 'Tests', outcome: 'ok', text: 'Tout est au vert.' },
    { stage: 'Commit', outcome: 'ok', text: 'Le code est enregistré.' },
    {
      stage: 'Relecture',
      outcome: 'alert',
      text: "Un agent relecteur rejoint le projet et reprend ce code. Il voit ce que les tests ont manqué\u00a0: un gestionnaire peut se retirer son rôle, et plus personne ne gère l'application.",
    },
    { stage: 'Tests', outcome: 'alert', text: 'De nouveaux tests reproduisent le problème, et échouent.' },
    { stage: 'Code', outcome: 'ok', text: 'La règle est corrigée, les tests repassent au vert.' },
    { stage: 'Commit', outcome: 'ok', text: 'Depuis, aucun commit ne part sans relecture ni accord humain.' },
  ],
}

/** Du plus récent au plus ancien. */
export const timeline: TimelineEntry[] = [
  {
    id: 'epsi',
    kind: 'formation',
    period: 'Depuis 2026',
    start: '2026-09',
    title: "Bachelor Concepteur Développeur d'Applications, en alternance",
    shortTitle: "Bachelor à l'EPSI",
    organization: 'EPSI et Groupe\u00a0LILLET',
    location: 'Bordeaux',
    description:
      "À l'EPSI, projets menés en équipe sur des cas concrets, comme l'application de coaching santé PULSE.",
  },
  {
    id: 'stage-smatis',
    kind: 'stage',
    period: 'Janv. – févr. 2026',
    start: '2026-01',
    end: '2026-02',
    title: 'Stage de développement (BTS SIO, 2e année)',
    shortTitle: 'Stage à La Smatis',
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
    shortTitle: 'Stage à la CPAM',
    organization: 'CPAM de la Charente',
    location: 'Angoulême',
    description:
      'Application de gestion des ordres de mission\u00a0: formulaire de demande, gestion des rôles, génération de documents PDF et recherche des communes par API REST.',
  },
  {
    id: 'bts-sio',
    kind: 'formation',
    period: '2024 – 2026',
    start: '2024-09',
    end: '2026-06',
    title: 'BTS SIO option SLAM',
    shortTitle: 'BTS SIO',
    organization: 'Lycée Élie Vinet',
    location: 'Barbezieux',
    description:
      'Solutions logicielles et applications métiers\u00a0: développement web et mobile, bases de données, gestion de projet.',
  },
]
