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
- `src/components/` : une section ou un élément par fichier (`Header`, `Hero`, `About`, `Projects`, `ProjectCard`, `Skills`, `Timeline`, `Contact`, `Footer`, `Section`, `ButtonLink`, `Chip`, `SocialLinks`, `ProfilePhoto`, `Reveal`, `ShaderBackground`, `DecodeText`)
- `src/components/icons/` : icônes SVG inline
- `src/assets/` : images du contenu en WebP (`photo-profil.webp`, `projets/<projet>.webp` en 16:9, 1280×720), importées dans `src/data/portfolio.ts` pour que Vite les versionne
- `src/utils/` : `trackPointer` (position de la souris dans `--pointer-x` / `--pointer-y`, et en proportion dans `--pointer-px` / `--pointer-py`, pour les halos et l'inclinaison 3D)
- `src/hooks/` : `useInView` (apparition au défilement, utilisé par `Reveal`) et `useActiveSection` (lien de la section en cours dans l'en-tête, calculé au défilement)
- `src/index.css` : import de la police Inter (`@fontsource-variable/inter`), de Tailwind, tokens du design system dans `@theme`, utilitaires d'effets (`@utility` : `animate-scroll-progress`, `animate-timeline-fill`, `bg-spotlight`, `border-spotlight`, `bg-grid`, `bg-grid-spotlight`, `tilt-3d`), styles de base
- `src/test/setup.ts` : setup Vitest (matchers jest-dom, `getContext` du canvas qui renvoie `null` : jsdom n'a pas WebGL)
- `src/test/intersectionObserverMock.ts` : faux `IntersectionObserver` pour tester les animations au défilement (jsdom n'en a pas)
- Tests à côté du composant : `Composant.test.tsx`
- `public/` : fichiers servis tels quels (`favicon.svg`)

## Maquettes
- Référence visuelle : `../docs/maquettes/` (captures desktop/mobile, design system, HTML Stitch). Lire son `README.md` avant d'intégrer : contenu et images fictifs, deux mises en page à fusionner en une page responsive.

## Conventions
- Composants en export nommé (`export function App()`), un composant par fichier
- Styles en classes Tailwind uniquement, pas de CSS modules. Couleurs et tailles de texte : tokens du `@theme` (`bg-surface`, `text-on-surface-muted`, `text-headline-lg`…), pas de valeurs en dur
- Mobile d'abord, mise en page desktop à partir de `md:`
- Variantes de style : table `Record<Variante, string>` (voir `ButtonLink`, `Chip`), jamais de classe construite par concaténation partielle
- Animations : discrètes, toujours derrière `motion-safe:` pour respecter « réduire les animations ». Apparition au défilement avec `<Reveal>`. Effets liés au défilement en CSS natif (`animation-timeline`, derrière `@supports`) : sans prise en charge, l'élément reste à l'échelle 0 et l'effet disparaît simplement. Halo au survol : `onPointerMove={trackPointer}` sur un parent `group relative`, calque `aria-hidden` avec `bg-spotlight` ou `border-spotlight`, visible en `motion-safe:group-hover:opacity-100`. Ne pas mettre `overflow-hidden` sur un parent de `border-spotlight` (le halo est posé sur la bordure et serait rogné). Inclinaison 3D : survol détecté par un conteneur fixe (`group` + `onPointerMove={trackPointer}`), `motion-safe:group-hover:tilt-3d` + `transform-3d` sur la carte et ses conteneurs, enfants en `group-hover:translate-z-*` (voir `ProjectCard`) ; un `overflow-hidden` aplatit la 3D de ses enfants. Fond WebGL : `<ShaderBackground>` dans un parent `relative isolate` (pause hors écran, image fixe avec « réduire les animations », rien sans WebGL). Titres courts qui se décodent : `<DecodeText>` (le vrai texte reste accessible et imprimable). Un élément animé avec `transform` devient la référence des enfants en `absolute` : garder ces enfants hors de `<Reveal>` (voir la pastille de `Timeline`)
- Contenu : jamais de texte en dur dans les composants s'il relève du profil ; l'ajouter dans `src/data/portfolio.ts`
- Imports relatifs avec l'extension `.tsx`/`.ts` (`allowImportingTsExtensions` + `verbatimModuleSyntax` : utiliser `import type` pour les types)
- Règles React/TS détaillées : skill `dev-agents:stack-react`

## Points d'attention
- `noUnusedLocals` et `noUnusedParameters` sont actifs : une variable ou un import inutilisé casse `npm run build`.
- `npm run build` lance `tsc -b`, qui vérifie aussi les fichiers de test (`include: ["src"]`).
