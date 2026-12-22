# Portfolio

Site portfolio personnel : une application React d'une seule page, adaptée au mobile et au desktop.

## Stack

- **Frontend** : React 19, TypeScript, Tailwind CSS v4, Vite
- **Tests** : Vitest + Testing Library
- **Lint** : oxlint
- **Backend** : aucun pour l'instant (Node + TypeScript prévu si une base de données devient nécessaire)

## Démarrage rapide

### Prérequis

- [Node.js](https://nodejs.org/) **22.12+ ou 24+** (versions LTS ; Vitest refuse Node 23 et 25), npm inclus
- Git

Vérifier les versions :

```bash
node -v
```

### Installation

```bash
git clone https://github.com/mdeguil/portfolio.git
```

```bash
cd portfolio/frontend
```

```bash
npm ci
```

`npm ci` installe exactement les versions du `package-lock.json`. Pour ajouter une dépendance, utiliser `npm install <paquet>`.

Aucune variable d'environnement n'est nécessaire pour le moment.

### Lancer en développement

Depuis `frontend/` :

```bash
npm run dev
```

Le site est servi sur http://localhost:5173 et se recharge à chaque modification.

## Commandes

Toutes les commandes se lancent depuis `frontend/`.

| Action | Commande |
| --- | --- |
| Serveur de développement | `npm run dev` |
| Tests (une fois) | `npm test` |
| Tests en continu | `npm run test:watch` |
| Lint | `npm run lint` |
| Build de production (vérification TypeScript + bundle dans `dist/`) | `npm run build` |
| Prévisualiser le build (http://localhost:4173) | `npm run preview` |

`npm run build` échoue s'il reste un import ou une variable inutilisés (`noUnusedLocals`, `noUnusedParameters`).

## Structure

```text
portfolio/
├── CLAUDE.md            # Contexte du projet pour les agents IA
├── docs/
│   └── maquettes/       # Maquettes Stitch de départ (historique)
└── frontend/            # Application React
    ├── CLAUDE.md        # Conventions du frontend
    ├── index.html       # Page HTML d'entrée
    ├── public/          # Fichiers servis tels quels (favicon…)
    ├── src/
    │   ├── main.tsx     # Point d'entrée React
    │   ├── App.tsx      # Assemble les sections de la page
    │   ├── assets/      # Captures des projets (WebP)
    │   ├── components/  # Sections et éléments d'interface
    │   ├── data/        # Contenu du portfolio (portfolio.ts)
    │   ├── hooks/       # Arrivée à l'écran, section en cours
    │   ├── index.css    # Import de Tailwind et styles globaux
    │   └── test/        # Configuration des tests
    ├── vite.config.ts   # Config Vite, Tailwind et Vitest
    └── package.json
```

## Modifier le contenu

Tout le texte du site (profil, projets, méthode, compétences, parcours, liens) est dans [`frontend/src/data/portfolio.ts`](frontend/src/data/portfolio.ts). Le contenu est tiré des dépôts GitHub et de l'ancien portfolio de BTS ; les points encore à compléter sont listés en tête du fichier (`TODO`).

## Identité visuelle

Un design sobre et coloré : un bleu franc pour l'accueil et le contact, une couleur par projet, la police Mona Sans, et un planning du parcours en page d'accueil. Les règles (couleurs, grille, animations) sont dans [`frontend/CLAUDE.md`](frontend/CLAUDE.md). Les maquettes de départ, dans [`docs/maquettes/`](docs/maquettes/README.md), sont gardées pour l'historique.

## Conventions

Commits, branches et pull requests suivent [Conventional Commits](https://www.conventionalcommits.org/fr/), en français (ex. `feat(projets): ajouter la grille des projets`). Les conventions de code sont décrites dans [`frontend/CLAUDE.md`](frontend/CLAUDE.md).
