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
- `src/components/` : une section ou un élément par fichier (`Header`, `Hero`, `DuskScene`, `About`, `Projects`, `ProjectCard`, `Skills`, `Timeline`, `Contact`, `Footer`, `Section`, `ButtonLink`, `Chip`, `SocialLinks`, `ProfilePhoto`, `Reveal`, `TypewriterText`)
- `src/components/icons/` : icônes SVG inline ; les icônes d'interface sont dessinées en pixels (`shapeRendering="crispEdges"`, grille de 12 à afficher à 12, 24 ou 36px ; sauf `CursorIcon`, grille de 6×8 à afficher à 12×16 ou 18×24px), les logos GitHub et LinkedIn restent vectoriels. Les afficher à un multiple entier de leur grille, sinon les pixels sont inégaux
- `src/assets/` : images du contenu en WebP (`photo-profil.webp`, `projets/<projet>.webp` en 16:9, 1280×720), importées dans `src/data/portfolio.ts` pour que Vite les versionne
- `src/utils/` : `sound` (effets sonores 8 bits en Web Audio, coupés par défaut, choix retenu dans `localStorage`) et `pixelate` (`drawPixelSprite` : convertit une image en sprite pixel art dans un canvas)
- `src/hooks/` : `useInView` (apparition au défilement, utilisé par `Reveal`), `useActiveSection` (lien de la section en cours dans l'en-tête, calculé au défilement) et `useSoundEnabled` (état des effets sonores)
- `src/index.css` : polices (`@fontsource-variable/pixelify-sans`, `@fontsource/silkscreen`, `@fontsource-variable/rubik`), Tailwind, tokens du design system dans `@theme`, utilitaires (`@utility` : `pixel-border`, `pixel-panel`, `pixel-button`, `pixel-rule`, `bg-dither`, `rendering-pixelated`, `bg-hills-far`, `bg-hills-near`, `bg-stars-a`, `bg-stars-b`, `animate-scroll-progress`, `animate-timeline-fill`), styles de base
- `src/test/setup.ts` : setup Vitest (matchers jest-dom, `getContext` du canvas qui renvoie `null` : jsdom n'a ni canvas 2D ni WebGL)
- `src/test/intersectionObserverMock.ts` : faux `IntersectionObserver` pour tester les animations au défilement (jsdom n'en a pas)
- Tests à côté du composant : `Composant.test.tsx`
- `public/` : fichiers servis tels quels (`favicon.svg`)

## Design
Thème « jeu vidéo en pixel art », original (aucun jeu existant reproduit) : le portfolio se présente comme un écran de sélection du personnage devant un crépuscule, chaque section porte un nom tiré du jeu (Fiche perso, Quêtes, Inventaire, Progression, Multijoueur) au-dessus de son vrai titre.
- **Couleurs** (`@theme`) : fond nuit `surface` (#1a1433), panneaux `surface-panel`, cases `surface-slot`, contours et ombres `ink`, texte `on-surface` / `on-surface-muted`, filets `outline`. Accents à rôle fixe : `primary` jaune pièce pour les actions et ce qui est en cours, `accent` rose pour le décor (Joueur 1, ombre du nom), `progress` vert menthe pour la progression (barre d'XP, niveaux passés). Ciel : `dusk-1` à `dusk-6`, collines `hill-far`.
- **Polices** : `font-display` (Pixelify Sans) pour les titres, boutons et valeurs ; `font-pixel` (Silkscreen, en capitales) pour les petites étiquettes, en `text-pixel-md` (16px) ou `text-pixel-sm` (12px) ; `font-sans` (Rubik) pour tout texte courant, qui doit rester lisible.
- **Unité** : le pixel de jeu vaut 4px (une unité d'espacement). Bordures, ombres et décalages en multiples de 4px.
- Les anciennes maquettes Stitch (`../docs/maquettes/`) ne sont plus la référence visuelle : elles restent pour l'historique.

## Conventions
- Composants en export nommé (`export function App()`), un composant par fichier
- Styles en classes Tailwind uniquement, pas de CSS modules. Couleurs et tailles de texte : tokens du `@theme` (`bg-surface`, `text-on-surface-muted`, `text-headline-lg`…), pas de valeurs en dur
- Mobile d'abord, mise en page desktop à partir de `md:`
- Variantes de style : table `Record<Variante, string>` (voir `ButtonLink`, `ProjectCard`), jamais de classe construite par concaténation partielle
- Éléments pixel : bordure crantée avec `pixel-border` (couleur via `[--pixel-border:...]`), panneau avec ombre portée `pixel-panel`, bouton avec biseau `pixel-button` (couleur du biseau via `[--pixel-bevel:...]`, retiré à l'appui). Ces bordures sont des ombres qui débordent de 4 à 8px : laisser de la place autour, pas d'`overflow-hidden` sur un parent proche, et au moins `gap-3` entre deux éléments bordés. `--pixel-border` est héritée : un enfant bordé dont la couleur ne doit pas suivre celle du parent (survol d'une carte) fixe la sienne (voir les liens de `ProjectCard`)
- Animations : par paliers comme un sprite (`ease-[steps(n,end)]`, `steps()` dans les keyframes), toujours derrière `motion-safe:` pour respecter « réduire les animations ». Apparition au défilement avec `<Reveal>`, entrée du haut de page avec `animate-pixel-in`, clignotement avec `animate-blink`. Seules animations en continu : les étoiles du décor (`animate-twinkle`) et les curseurs qui clignotent. Effets liés au défilement en CSS natif (`animation-timeline`, derrière `@supports`) : sans prise en charge, l'élément reste à l'échelle 0 et l'effet disparaît simplement. Texte qui s'écrit lettre par lettre : `<TypewriterText>` (le vrai texte reste accessible et imprimable). Un élément animé avec `transform` devient la référence des enfants en `absolute` : garder ces enfants hors de `<Reveal>` (voir le repère de `Timeline`)
- Sons : `playSound(...)` sur une action du visiteur (clic) seulement, jamais au chargement ni au survol ; la fonction ne fait rien tant que le visiteur n'a pas activé le son
- Décor (ciel, étoiles, collines) : `aria-hidden` et `print:hidden`
- Contenu : jamais de texte en dur dans les composants s'il relève du profil ; l'ajouter dans `src/data/portfolio.ts`
- Imports relatifs avec l'extension `.tsx`/`.ts` (`allowImportingTsExtensions` + `verbatimModuleSyntax` : utiliser `import type` pour les types)
- Règles React/TS détaillées : skill `dev-agents:stack-react`

## Points d'attention
- `noUnusedLocals` et `noUnusedParameters` sont actifs : une variable ou un import inutilisé casse `npm run build`.
- `npm run build` lance `tsc -b`, qui vérifie aussi les fichiers de test (`include: ["src"]`).
