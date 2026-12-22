# Portfolio — frontend

Application React du portfolio. Toutes les commandes se lancent depuis `frontend/`.

## Stack
- React 19 + TypeScript 7 (`strict`), Vite 8, plugin `@vitejs/plugin-react`
- Tailwind CSS v4 via `@tailwindcss/vite` (pas de `tailwind.config.*`, import dans `src/index.css`)
- Tests : Vitest 5 + Testing Library (`jsdom`, globals activés, `@testing-library/jest-dom`)
- Lint : oxlint (`.oxlintrc.json`), pas de Prettier ni d'ESLint
- Gestionnaire de paquets : npm (`package-lock.json`)

## Commandes
| Action | Commande |
| --- | --- |
| Installer | `npm ci` |
| Lancer en dev | `npm run dev` |
| Build (typecheck + bundle) | `npm run build` |
| Tests | `npm test` (`npm run test:watch` en continu) |
| Lint | `npm run lint` |
| Prévisualiser le build | `npm run preview` |

## Structure
- `src/main.tsx` : point d'entrée, monte `<App />` dans `#root`
- `src/App.tsx` : assemble les sections de la page (export nommé)
- `src/data/portfolio.ts` : **tout le contenu** (profil, projets, méthode, compétences, parcours) et ses types. Contenu réel, sauf les points listés en `TODO` en tête du fichier
- `src/components/` : une section ou un élément par fichier (`Header`, `Hero`, `CareerPlan`, `Projects`, `ProjectCard`, `MethodSection`, `Skills`, `Timeline`, `About`, `Contact`, `Footer`, `Section`, `Row`, `Button`, `ButtonLink`, `CopyButton`, `Chip`, `SocialLinks`, `Reveal`)
- `src/components/icons/` : icônes SVG inline
- `src/assets/projets/<projet>.webp` : captures de projets (16:9, 1280×720), importées dans `src/data/portfolio.ts`
- `src/utils/` : `careerPlan` (lignes du planning de l'accueil), `timelineScale` (place des périodes sur un axe commun), `periodSide` (côté où écrire une période), `anchors` (ancres des projets et des étapes du parcours), `buttonClasses` (apparence commune à `Button` et `ButtonLink`)
- `src/hooks/` : `useInView` (arrivée à l'écran) et `useActiveSection` (lien de la section en cours dans l'en-tête ; `null` en haut de page)
- `src/index.css` : police Mona Sans (`@fontsource-variable/mona-sans`, axes graisse et largeur), Tailwind, tokens et animations dans `@theme`, utilitaire `tone-ink`, styles de base
- `src/test/setup.ts` : setup Vitest (matchers jest-dom)
- `src/test/intersectionObserverMock.ts` : faux `IntersectionObserver` pour tester les animations au défilement (jsdom n'en a pas)
- Tests à côté du composant : `Composant.test.tsx`
- `public/` : fichiers servis tels quels (`favicon.svg`)

## Identité visuelle
Le site s'adresse à des recruteurs : sobre et factuel. Matéo a écarté l'illustration, les mini-jeux et les effets gratuits, jugés enfantins : ne pas en réintroduire.
- **Fil conducteur** : la page se lit comme un planning, d'après Mura, le projet phare. L'accueil montre le parcours en diagramme de Gantt (`CareerPlan`), et chaque section garde la même grille : titre dans la première colonne (`--spacing-aside`), contenu à droite (à partir de `md:` pour l'accueil, de `lg:` pour les sections, où le contenu a besoin de plus de place)
- **Couleurs** : encre bleu nuit sur blanc. `formation`, `stage` et `projet` ont un sens et ne servent qu'à lui, jamais à décorer. Trio vérifié pour les daltoniens : revérifier avant de le changer. Pas de texte dans ces couleurs, un repère coloré suffit
- **Police** : Mona Sans. `font-stretch-expanded` réservé au nom et aux titres de section
- **Mouvement** : un seul moment fort, le balayage du planning, où chaque barre se remplit à sa date. Ailleurs, de simples fondus (`Reveal`)

## Conventions
- Composants en export nommé (`export function App()`), un composant par fichier
- Styles en classes Tailwind uniquement, pas de CSS modules. Couleurs et tailles de texte : tokens du `@theme` (`bg-surface`, `text-on-surface-muted`, `text-headline-lg`…), pas de valeurs en dur. Seules les valeurs calculées passent par `style` (`--delay`, `--duration`, position des barres)
- Section sombre : `tone="ink"` sur `Section`. L'utilitaire `tone-ink` redéfinit les tokens : garder les classes habituelles à l'intérieur
- Lignes à deux colonnes (repère à gauche, texte à droite) : `Row`
- Mobile d'abord, mise en page desktop à partir de `md:`
- Variantes de style : table `Record<Variante, string>` (voir `buttonClasses`, `CareerPlan`), jamais de classe construite par concaténation partielle
- Animations : toujours derrière `motion-safe:`, avec un état final complet sans elles. Apparition au défilement avec `<Reveal>`. Animations du `@theme` déclenchées à l'écran (`animate-bar`, `animate-sweep`, `animate-fade`) : le parent passe de `[--play:paused]` à `[--play:running]` avec `useInView`, `--delay` et `--duration` règlent le rythme, et `print:animate-none` garde l'état final à l'impression. Les déclarer dans `@theme inline` : un simple `@theme` lirait ces variables sur `:root` et tout partirait au chargement (couvert par `src/index.css.test.ts`)
- Planning de l'accueil : `schedule` seulement pour un projet dont les dates sont sûres, au mois près
- Compétences ↔ projets : la section Compétences allume les projets d'après leurs `tags` et `otherSkills`. N'y mettre que des technologies constatées dans le dépôt du projet
- Traits de caractère et cas de la section Méthode : toujours un fait vérifiable dans un dépôt, jamais un adjectif seul
- Contenu : jamais de texte en dur dans les composants s'il relève du profil (les libellés d'interface, comme « Copier l'adresse », y restent) ; espace insécable `\u00a0` devant `:`, `;`, `?` et `!` ; l'ajouter dans `src/data/portfolio.ts`
- Imports relatifs avec l'extension `.tsx`/`.ts` (`allowImportingTsExtensions` + `verbatimModuleSyntax` : utiliser `import type` pour les types)
- Règles React/TS détaillées : skill `dev-agents:stack-react`

## Points d'attention
- `noUnusedLocals` et `noUnusedParameters` sont actifs : une variable ou un import inutilisé casse `npm run build`.
- `npm run build` lance `tsc -b`, qui vérifie aussi les fichiers de test (`include: ["src"]`).
