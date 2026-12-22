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
- `src/data/portfolio.ts` : **tout le contenu** (profil, traits de caractère, passions, projets, compétences, parcours) et ses types. Contenu réel, sauf les points listés en `TODO` en tête du fichier
- `src/components/` : une section ou un élément par fichier (`Header`, `Hero`, `About`, `Traits`, `TraitFigure`, `Passions`, `RunnerGame`, `RunnerScene`, `LoopMaker`, `AgentRelay`, `Projects`, `ProjectCard`, `ProjectVisual`, `Skills`, `Timeline`, `Contact`, `Footer`, `Section`, `Button`, `ButtonLink`, `CopyButton`, `Chip`, `SocialLinks`, `LivingPortrait`, `Reveal`, `ShaderBackground`, `WaveText`)
- `src/components/icons/` : icônes SVG inline
- `src/assets/` : images en WebP. `projets/<projet>.webp` (16:9, 1280×720), importées dans `src/data/portfolio.ts` ; `portrait/tete.webp` et `portrait/corps.webp`, calques de `LivingPortrait` (voir `../docs/portrait/README.md` avant d'y toucher)
- `src/utils/` : `trackPointer` (position de la souris dans `--pointer-x` / `--pointer-y`, et en proportion dans `--pointer-px` / `--pointer-py`, pour le halo et l'inclinaison 3D), `timelineScale` (place les périodes du parcours sur un axe commun), `projectAnchor` (ancre d'une carte de projet), `runner` (règles du mini-jeu et dessin du niveau, sans affichage), `drumKit` (instruments synthétisés et motifs de la boucle), `buttonClasses` (apparence commune à `Button` et `ButtonLink`)
- `src/hooks/` : `useInView` (arrivée à l'écran), `useLeaveScreen` (sortie de l'écran ou onglet masqué, pour arrêter un jeu ou un son), `useLoopPlayer` (lecture de la boucle), `useGaze` (regard et clignements du portrait) et `useActiveSection` (lien de la section en cours dans l'en-tête ; `null` en haut de page)
- `src/index.css` : police Recursive (`@fontsource-variable/recursive`, axes graisse et `CASL`), Tailwind, tokens et animations dans `@theme`, utilitaires (`@utility` : `tone-shirt`, `tone-skin`, `tone-paper`, `tone-iris`, `font-casual`, `font-linear`, `animate-scroll-progress`, `animate-header-fill`, `border-spotlight`, `tilt-3d`), styles de base
- `src/test/setup.ts` : setup Vitest (matchers jest-dom, `getContext` du canvas qui renvoie `null` : jsdom n'a pas WebGL)
- `src/test/intersectionObserverMock.ts` : faux `IntersectionObserver` pour tester les animations au défilement (jsdom n'en a pas)
- Tests à côté du composant : `Composant.test.tsx`
- `public/` : fichiers servis tels quels (`favicon.svg`)

## Identité visuelle
- `../docs/maquettes/` : référence de structure seulement. Les couleurs, la police et les animations viennent du portrait (`../docs/portrait/README.md`).

## Conventions
- Composants en export nommé (`export function App()`), un composant par fichier
- Styles en classes Tailwind uniquement, pas de CSS modules. Couleurs et tailles de texte : tokens du `@theme` (`bg-surface`, `text-on-surface-muted`, `text-headline-lg`…), pas de valeurs en dur (exceptions : les dessins SVG du portrait et le shader). Seules les variables CSS calculées passent par `style` (`--delay`, positions de la frise)
- Fond d'une section : prop `tone` de `Section` (`surface`, `shirt`, `skin`, `paper`, `iris`). Les utilitaires `tone-*` redéfinissent les tokens pour tout ce que la section contient, et s'emboîtent (encart `tone-paper` dans une section `tone-skin`) : garder les classes habituelles (`text-on-surface`, `bg-primary`…) à l'intérieur, sans couleur propre au ton
- `font-casual` (tracé au pinceau) réservé aux noms : Matéo, sections, projets ; tout le reste garde le tracé droit par défaut. Dans Recursive, ni la graisse ni `CASL` ne changent la largeur des lettres : on peut les animer sans décaler la mise en page
- Mobile d'abord, mise en page desktop à partir de `md:`
- Variantes de style : table `Record<Variante, string>` (voir `buttonClasses`, `ProjectCard`), jamais de classe construite par concaténation partielle
- Animations : toujours derrière `motion-safe:`, avec un état final complet sans elles. Apparition au défilement avec `<Reveal>` ; titres avec `<WaveText>`. Animations du `@theme` déclenchées à l'écran (`animate-draw`, `animate-appear`, `animate-bar`…) : le parent passe de `[--play:paused]` à `[--play:running]` avec `useInView`, le décalage se règle avec `--delay`, et `print:animate-none` garde l'état final à l'impression. Déclarer ces animations dans `@theme inline` (un simple `@theme` lirait `--delay` et `--play` sur `:root` et tout partirait au chargement ; couvert par `src/index.css.test.ts`). Effets liés au défilement en CSS natif (`animation-timeline`, derrière `@supports`) : sans prise en charge, ils disparaissent simplement. Halo au survol : `onPointerMove={trackPointer}` sur un parent `group relative`, calque `aria-hidden` avec `border-spotlight` ; ne pas mettre `overflow-hidden` sur ce parent (le halo serait rogné). Inclinaison 3D : survol détecté par un conteneur fixe, `motion-safe:group-hover:tilt-3d` + `transform-3d` sur la carte et ses conteneurs, enfants en `group-hover:translate-z-*`, force réglée par `--tilt` (voir `ProjectCard`) ; un `overflow-hidden` aplatit la 3D de ses enfants. Fond WebGL : `<ShaderBackground>` dans un parent `relative isolate` (pause hors écran, image fixe avec « réduire les animations », rien sans WebGL)
- Compétences ↔ projets : la section Compétences allume les projets d'après leurs `tags` et `otherSkills`. N'y mettre que des technologies constatées dans le dépôt du projet
- Section Passions : chaque passion s'essaie sur place. Jeu et son ne démarrent que sur un clic et s'arrêtent hors de l'écran. Les touches du jeu ne sont lues que lorsqu'il a le focus
- Traits de caractère et relais des agents : toujours un fait vérifiable dans un dépôt, jamais un adjectif seul
- Contenu : jamais de texte en dur dans les composants s'il relève du profil (les libellés d'interface, comme « Jouer », y restent) ; espace insécable `\u00a0` devant `:`, `;`, `?` et `!` ; l'ajouter dans `src/data/portfolio.ts`
- Imports relatifs avec l'extension `.tsx`/`.ts` (`allowImportingTsExtensions` + `verbatimModuleSyntax` : utiliser `import type` pour les types)
- Règles React/TS détaillées : skill `dev-agents:stack-react`

## Points d'attention
- `noUnusedLocals` et `noUnusedParameters` sont actifs : une variable ou un import inutilisé casse `npm run build`.
- `npm run build` lance `tsc -b`, qui vérifie aussi les fichiers de test (`include: ["src"]`).
