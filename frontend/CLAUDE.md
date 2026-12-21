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
- `src/data/portfolio.ts` : **tout le contenu** (profil, projets, compétences, parcours) et ses types. Contenu réel, sauf les points listés en `TODO` en tête du fichier
- `src/components/` : une section ou un élément par fichier (`Header`, `Hero`, `StackTicker`, `About`, `Projects`, `ProjectCard`, `Skills`, `Timeline`, `Contact`, `Footer`, `Section`, `ButtonLink`, `Chip`, `SocialLinks`, `ProfilePhoto`, `Reveal`, `StreamText`, `LetterReveal`, `ReadingStatus`, `NeuralBackground`, `CopyButton`)
- `src/components/icons/` : icônes SVG inline au trait (grille de 24, `stroke="currentColor"`), taille et couleur données par `className` ; logos GitHub et LinkedIn pleins
- `src/assets/` : images du contenu en WebP (`photo-profil.webp`, `projets/<projet>.webp` en 16:9, 1280×720), importées dans `src/data/portfolio.ts` pour que Vite les versionne
- `src/utils/` : `motion` (`canAnimate` : faux si le navigateur ne connaît pas `matchMedia` ou si le visiteur a demandé de réduire les animations ; `staggerStyle` : rang d'un élément dans une cascade, en variable CSS `--i`), `spotlight` (`trackSpotlight` : place le halo `bg-spotlight` sous le pointeur), `neuralNetwork` (dessin du réseau de neurones du haut de page dans un canvas ; le pointeur décale les nœuds proches sans les accumuler)
- `src/hooks/` : `useInView` (apparition au défilement, utilisé par `Reveal` et les sections), `useActiveSection` (lien de la section en cours dans l'en-tête, calculé au défilement), `useAgentSequence` (étapes de la session du haut de page : demande, lecture du profil en plusieurs étapes, réponse, terminé ; relance avec `replay`) et `useCountUp` (chiffres qui comptent jusqu'à leur valeur)
- `src/index.css` : polices (`@fontsource-variable/instrument-sans`, `@fontsource-variable/martian-mono`), Tailwind, tokens du design system dans `@theme` (thème clair) et leur version sombre (`@media (prefers-color-scheme: dark)`), animations (`@keyframes` dans `@theme`), utilitaires (`@utility` : `animate-scroll-progress`, `animate-timeline-fill`, `animate-dot-pop`, `text-shimmer`, `mask-fade-x`, `mask-fade-y`, `bg-spotlight`, `bg-dot-grid`), styles de base
- `src/test/setup.ts` : setup Vitest (matchers jest-dom, `getContext` des canvas neutralisé : jsdom ne dessine pas)
- `src/test/intersectionObserverMock.ts` : faux `IntersectionObserver` pour tester les animations au défilement (jsdom n'en a pas)
- Tests à côté du composant : `Composant.test.tsx`
- `public/` : fichiers servis tels quels (`favicon.svg`)

## Design
Thème « session avec un agent IA », technique et vivant : le haut de page est une session posée sur un réseau de neurones animé (`NeuralBackground`, qui suit le pointeur et s'accélère quand l'agent travaille). Le visiteur demande « Présente-toi en quelques mots », l'agent lit le profil étape par étape (`ReadingStatus`, chiffres réels qui comptent), le nom apparaît lettre par lettre, le portrait est balayé par une ligne d'analyse et la réponse s'écrit mot à mot, puis des suggestions mènent aux sections ; un bouton « rejouer » relance la session. Sous le haut de page, un bandeau fait défiler la stack (`StackTicker`, décor). Chaque section répond à une question du visiteur, tapée lettre par lettre au-dessus de son titre quand elle arrive à l'écran (`prompt` de `<Section>`), puis son contenu apparaît en cascade. Les réponses sont préparées à partir de `src/data/portfolio.ts` : il n'y a ni vrai modèle ni champ de saisie, et le design ne doit pas laisser croire le contraire.
- **Clair ou sombre selon le système** : les couleurs du `@theme` sont celles du thème clair, redéfinies dans `@media (prefers-color-scheme: dark)`. Toujours passer par les tokens, jamais `dark:` ni de couleur en dur, sinon un des deux thèmes casse.
- **Couleurs** : fond `surface`, cartes et panneaux `surface-panel`, zones en retrait et étiquettes `surface-sunken`, texte `on-surface` / `on-surface-muted`, filets `outline` / `outline-strong`. Un seul accent, `primary` (framboise), pour les actions, ce qui est en cours et les lieux ; texte posé dessus en `on-primary`. `success` seulement pour un état terminé (profil lu, session terminée). Contraste vérifié dans les deux thèmes (au moins 4,5:1 pour le texte).
- **Polices** : `font-mono` (Martian Mono) pour les titres, le nom, les demandes, les étiquettes et le code, en `text-code-md` ou `text-code-sm` pour les petites tailles ; `font-sans` (Instrument Sans) pour le texte courant.
- **Formes** : bordures fines de 1px, coins `rounded-sm` à `rounded-lg`. Ombre sur le panneau de session, et sur les cartes de projet au survol (teintée de l'accent).
- **Survol** : les panneaux et cartes (projets, compétences, repères de « À propos ») portent un halo qui suit le pointeur (`bg-spotlight` + `trackSpotlight`) ; les cartes de projet se soulèvent et leur capture s'approche.
- Les anciennes maquettes Stitch (`../docs/maquettes/`) ne sont plus la référence visuelle : elles restent pour l'historique.

## Conventions
- Composants en export nommé (`export function App()`), un composant par fichier
- Styles en classes Tailwind uniquement, pas de CSS modules (exceptions : les variables CSS `--i` de `staggerStyle` et `--spot-x` / `--spot-y` de `trackSpotlight`). Couleurs et tailles de texte : tokens du `@theme` (`bg-surface`, `text-on-surface-muted`, `text-headline-lg`…), pas de valeurs en dur
- Mobile d'abord, mise en page desktop à partir de `md:`
- Variantes de style : table `Record<Variante, string>` (voir `ButtonLink`, `ProjectCard`), jamais de classe construite par concaténation partielle
- Animations : douces (`ease-out`, 150 à 600 ms pour une transition), toujours derrière `motion-safe:` pour respecter « réduire les animations ». Apparition au défilement avec `<Reveal>` (`from="left"` pour arriver de la gauche) ou `useInView` ; cascade avec `staggerStyle(index)` et un délai `motion-safe:[transition-delay:calc(var(--i)*…)]`. Entrée de la session du haut de page pilotée par `useAgentSequence` (qui passe directement à l'étape « terminé » si `canAnimate()` est faux). Animations en continu, et seulement celles-ci : le réseau du haut de page (canvas, arrêté hors de l'écran et figé en image fixe sans animation), le bandeau de la stack (`animate-marquee`, arrêté au survol), les points qui battent (`animate-pulse-dot` : en-tête, bandeau, étape en cours du parcours, session qui travaille), le chargement et le reflet de l'étape de lecture (`animate-spin`, `animate-shimmer`), les curseurs de texte (`animate-caret`) et, au survol seulement, la trame et le curseur des projets sans capture (`animate-grid-drift`, `animate-caret`). Effets liés au défilement en CSS natif (`animation-timeline`, derrière `@supports`) : sans prise en charge, la barre de progression et le remplissage du parcours restent à l'échelle 0 et disparaissent simplement, les points du parcours (`animate-dot-pop`) restent visibles. Texte qui s'écrit mot à mot ou lettre par lettre : `<StreamText>` (`unit="char"`, `interval` pour un long texte) ; lettres qui sortent du flou : `<LetterReveal>`. Dans les deux cas, le texte complet reste accessible et imprimable. Un élément animé avec `transform` devient la référence des enfants en `absolute` : garder ces enfants hors de `<Reveal>` (voir le point de `Timeline`)
- Contenu caché en attendant une animation : il reste dans le DOM, masqué seulement à l'écran (opacité, décalage) et visible à l'impression (`print:`)
- Décor (points, trames, réseau, bandeau, halos, barre de progression) : `aria-hidden`, et `print:hidden` s'il n'apporte rien sur papier
- Contenu : jamais de texte en dur dans les composants s'il relève du profil ; l'ajouter dans `src/data/portfolio.ts`
- Imports relatifs avec l'extension `.tsx`/`.ts` (`allowImportingTsExtensions` + `verbatimModuleSyntax` : utiliser `import type` pour les types)
- Règles React/TS détaillées : skill `dev-agents:stack-react`

## Points d'attention
- `noUnusedLocals` et `noUnusedParameters` sont actifs : une variable ou un import inutilisé casse `npm run build`.
- `npm run build` lance `tsc -b`, qui vérifie aussi les fichiers de test (`include: ["src"]`).
