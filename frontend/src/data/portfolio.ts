// Contenu du portfolio, tiré des dépôts GitHub de mdeguil, de l'ancien portfolio de BTS
// et des informations données par Matéo (passions, traits de caractère, projet phare).
// Les faits cités viennent des dépôts, relevés en décembre 2026 : jalons de Mura, mutants de File Manager, tickets de Réservations.
// Images : portrait et captures repris de l'ancien portfolio de BTS et du site de Mura.
// Espaces insécables (`\u00a0`) devant : ; ? ! pour ne jamais commencer une ligne par un signe.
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

/** Petit graphique qui accompagne un trait de caractère. */
export type TraitFigure =
  /** Une pastille par mutant, tous éliminés. */
  | { kind: 'mutants'; count: number }
  /** Une colonne par mois, un bloc par brique du projet déjà en place (`total`). */
  | { kind: 'blocks'; months: { label: string; total: number }[] }
  /** Une pastille par personne. */
  | { kind: 'team'; size: number }

/** Trait de caractère, toujours appuyé sur un fait vérifiable. */
export type Trait = {
  id: string
  title: string
  proof: string
  figure: TraitFigure
}

export type Profile = {
  name: string
  role: string
  pitch: string
  about: string
  facts: Fact[]
  traits: Trait[]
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
  /** Créneaux réservés sur une journée, dont un refusé. */
  | { kind: 'slots' }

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

export type PassionLink = {
  label: string
  href: string
}

export type Passion = {
  id: string
  title: string
  description: string
  link?: PassionLink
}

/** Étapes d'un changement de code, dans l'ordre où l'on y passe. */
export const agentStations = ['Code', 'Tests', 'Relecture', 'Commit'] as const

export type AgentStep = {
  station: (typeof agentStations)[number]
  /** `alert` : le travail repart en arrière. */
  outcome: 'ok' | 'alert'
  text: string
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
    "Étudiant à l'EPSI Bordeaux, je développe Mura, un outil de gestion de projet que l'on installe sur son propre serveur. Le reste du temps, il y a les jeux vidéo, la musique et les agents IA.",
  about:
    "J'ai découvert le C# en fabriquant un jeu de plateforme, et le métier avec un BTS SIO et deux stages à Angoulême, à la CPAM et à La Smatis. Je continue à l'EPSI Bordeaux. Ce que je construis va d'une application Android à un outil web complet, et je mène mes projets personnels de bout en bout.",
  facts: [
    { label: 'Formation actuelle', value: 'EPSI Bordeaux' },
    { label: 'Diplôme', value: 'BTS SIO option SLAM' },
    { label: 'Domaines', value: 'Web · Mobile · Logiciel' },
  ],
  traits: [
    {
      id: 'exigeant',
      title: 'Exigeant',
      proof:
        "Des tests au vert ne me suffisent pas. Sur File Manager, un outil a glissé 70 erreurs dans le code pour vérifier qu'ils les voyaient\u00a0: toutes ont été trouvées.",
      figure: { kind: 'mutants', count: 70 },
    },
    {
      id: 'perseverant',
      title: 'Persévérant',
      proof:
        "En mars 2026, Mura n'était qu'un schéma. Je l'ai repris en août, et chaque mois lui a apporté quelque chose\u00a0: les comptes, le planning, les équipes, les e-mails, puis l'anglais.",
      // D'après l'historique du dépôt : schémas, comptes, planning, équipes et e-mails, anglais.
      figure: {
        kind: 'blocks',
        months: [
          { label: 'Mars', total: 1 },
          { label: 'Août', total: 2 },
          { label: 'Sept.', total: 3 },
          { label: 'Oct.', total: 5 },
          { label: 'Nov.', total: 6 },
        ],
      },
    },
    {
      id: 'equipe',
      title: "Esprit d'équipe",
      proof:
        "PULSE s'est construit à cinq. Et en stage à la CPAM, j'ai défini le cahier des charges avec celles et ceux qui allaient s'en servir\u00a0: le service RH.",
      figure: { kind: 'team', size: 5 },
    },
  ],
  contactPitch:
    'Une question sur un projet, une idée à plusieurs, ou juste envie de parler jeux vidéo, musique ou agents IA\u00a0? Écrivez-moi.',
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
      "Mon projet phare. Au départ, un tableau de tâches inspiré de Trello\u00a0; aujourd'hui, un outil complet à installer sur son propre serveur\u00a0: planning en Gantt, équipes, notifications par e-mail, interface en français et en anglais. Je le développe avec Claude Code.",
    tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker', 'Claude Code'],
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
      "Application de coaching santé réalisée en équipe de cinq\u00a0: défis, objectifs et suivi de progression, avec une API REST et une interface web.",
    tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    otherSkills: ['SQL', 'Git & GitHub', 'JUnit', 'Claude Code'],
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
      alt: "Trois écrans d'Echappee\u00a0: liste des lieux, création d'un itinéraire et itinéraire tracé sur la carte",
    },
  },
  {
    id: 'reservations',
    title: 'Réservations',
    description:
      "Réservation de salles et de matériel, avec trois rôles, des quotas et un historique que personne ne peut modifier. Développée avec Claude Code, ticket par ticket\u00a0: chacun est relu, puis accepté ou corrigé.",
    tags: ['Node.js / Express', 'TypeScript', 'React', 'Claude Code'],
    otherSkills: ['SQL', 'Git & GitHub', 'Vitest'],
    repoUrl: 'https://github.com/mdeguil/Cr-no',
    drawing: { kind: 'slots' },
  },
  {
    id: 'nutrix',
    title: 'NUTRIX',
    description:
      "API de planification alimentaire pour un habitat isolé\u00a0: besoins nutritionnels de l'équipage, autonomie des stocks, prévisions et planning des repas.",
    tags: ['PHP', 'Symfony', 'API Platform', 'JWT'],
    drawing: { kind: 'stock' },
  },
  {
    id: 'first-game',
    title: 'FirstGame',
    description:
      "Jeu de plateforme en 2D pour découvrir Unity et le C#\u00a0: déplacements, ennemis, objets à ramasser et points de sauvegarde.",
    tags: ['C#', 'Unity'],
    otherSkills: ['Git & GitHub'],
    repoUrl: 'https://github.com/mdeguil/FirstGame',
    image: { src: firstGameImage, alt: 'Niveau de FirstGame\u00a0: le personnage entre un drapeau et une porte' },
  },
  {
    id: 'file-manager',
    title: 'File Manager',
    description:
      "Exercice de refactorisation d'un gestionnaire de fichiers en console fourni non testable\u00a0: tests unitaires, couverture de code et tests de mutation (70 mutants, tous éliminés).",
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
    skills: ['Git & GitHub', 'GitHub Actions', 'Docker', 'PostgreSQL', 'MySQL', 'JUnit', 'Vitest', 'pytest', 'Claude Code'],
  },
]

/** Chaque passion s'essaie sur place : le mini-jeu, la boucle à composer et le relais des agents (voir `Passions`). */
export const passions: Record<'games' | 'music' | 'agents', Passion> = {
  games: {
    id: 'jeux-video',
    title: 'Jeux vidéo',
    description:
      "FirstGame a été mon premier projet en C#, avec Unity. Ce petit niveau en reprend l'idée\u00a0: des pièces à ramasser, des bugs à écraser en leur sautant dessus. Sautez au bon moment, le drapeau est au bout.",
    link: { label: 'Voir FirstGame', href: '#projet-first-game' },
  },
  music: {
    id: 'musique',
    title: 'Musique',
    description: 'Composez votre boucle\u00a0: allumez une case, elle joue au passage suivant. Les notes vont toutes ensemble.',
  },
  agents: {
    id: 'agents-ia',
    title: 'Agents IA',
    description:
      "J'écris mes propres agents pour Claude Code, réunis dans un plugin\u00a0: un pour développer, un pour tester, un pour relire. Voici pourquoi le dernier est indispensable, avec une vraie faille du projet Réservations.",
    link: { label: 'Voir Réservations', href: '#projet-reservations' },
  },
}

/** Tickets T-03, T-08 et T-09 du projet Réservations, dans l'ordre de ses commits. */
export const agentRun: AgentStep[] = [
  { station: 'Code', outcome: 'ok', text: "L'agent écrit la gestion des rôles." },
  { station: 'Tests', outcome: 'ok', text: 'Tout est au vert.' },
  { station: 'Commit', outcome: 'ok', text: 'Le code est enregistré.' },
  {
    station: 'Relecture',
    outcome: 'alert',
    text: "Un agent relecteur rejoint le projet et reprend ce code. Il voit ce que les tests ont manqué\u00a0: un gestionnaire peut se retirer son rôle, et plus personne ne gère l'application.",
  },
  { station: 'Tests', outcome: 'alert', text: 'De nouveaux tests reproduisent le problème, et échouent.' },
  { station: 'Code', outcome: 'ok', text: 'La règle est corrigée, les tests repassent au vert.' },
  { station: 'Commit', outcome: 'ok', text: 'Depuis, aucun commit ne part sans relecture ni accord humain.' },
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
      'Application de gestion des ordres de mission\u00a0: formulaire de demande, gestion des rôles, génération de documents PDF et recherche des communes par API REST.',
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
      'Solutions logicielles et applications métiers\u00a0: développement web et mobile, bases de données, gestion de projet.',
  },
]
