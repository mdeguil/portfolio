---
name: "Thomas Moreau — Portfolio Minimal"
description: "Système de design minimaliste et sombre pour le portfolio d'un développeur web full-stack junior, avec une seule couleur d'accent cyan (#22d3ee) et la typographie Inter."
---

## Overview

Ce système de design repose sur une esthétique **minimaliste, sobre et technique**. Conçu pour un portfolio de développeur web full-stack junior, il privilégie la lisibilité, la hiérarchie typographique et des espaces de respiration généreux plutôt que des effets décoratifs. La palette quasi-noire (`#0a0a0a`) met en valeur le contenu, les captures de projets et une unique couleur d'accent cyan (`#22d3ee`) réservée exclusivement aux actions principales, liens et repères visuels. Aucun style Material Design n'est utilisé : les surfaces restent plates, structurées par de fines bordures de 1px.

## Colors

La palette s'articule autour d'un fond principal quasi-noir, de surfaces légèrement surélevées pour les cartes et étiquettes, d'un texte blanc cassé très lisible, d'un gris neutre pour les informations secondaires, et d'un seul accent cyan vif.

- **Surface & Texte :** Le fond `#0a0a0a` et le texte `#f5f5f5` offrent un contraste élevé sans éblouissement.
- **Accent unique :** `#22d3ee` est utilisé uniquement pour les boutons primaires, liens interactifs, puces de chronologie et états de survol.
- **Bordures :** Des bordures subtiles de 1px (`#27272a`) remplacent les ombres portées.

```yaml
colors:
  surface: "#0a0a0a"
  on-surface: "#f5f5f5"
  surface-container: "#121212"
  on-surface-container: "#f5f5f5"
  surface-chip: "#18181b"
  on-surface-chip: "#e4e4e7"
  on-surface-muted: "#a1a1aa"
  outline: "#27272a"
  outline-strong: "#3f3f46"
  primary: "#22d3ee"
  on-primary: "#0a0a0a"
```

## Typography

Une seule famille sans-serif, **Inter**, assure la cohérence de l'ensemble du site, avec un contraste net de taille et de graisse entre les titres et le corps de texte. Sur mobile, le texte courant reste à `16px` minimum pour garantir un confort de lecture optimal.

Icons: Inline SVG (icônes vectorielles légères en SVG inline pour GitHub, LinkedIn, liens externes et menu mobile, sans police d'icônes Material).

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Inter"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.01em
  title-md:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0em
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0em
  label-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0em
  label-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0em
  label-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.01em
```

## Layout & Spacing

Sur desktop (`1440px`), le contenu est centré dans un conteneur d'une largeur maximale de `1100px` (`max-w-5xl` / `1100px`) avec des marges latérales généreuses. Sur mobile (`390px`), les marges latérales sont fixées à `20px` (`px-5`). Tous les espacements suivent une grille stricte de `4px / 8px` cohérente avec l'échelle par défaut de Tailwind CSS. Les zones cliquables sur mobile respectent une hauteur minimale de `44px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-page-mobile: 20px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 64px
  section-lg: 96px
```

## Elevation & Depth

La profondeur repose exclusivement sur le contraste tonal entre `#0a0a0a` et `#121212` ainsi que sur des bordures fines de `1px` (`#27272a`). Aucune ombre portée lourde, aucun flou d'arrière-plan ni effet glassmorphism n'est employé.

## Shapes

Les rayons d'angles restent sobres et géométriques entre `8px` et `12px` pour les boutons, cartes et encadrés, tandis que la photo de profil et les points de la frise chronologique utilisent un rayon circulaire complet.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Les transitions sont rapides et discrètes, limitées aux changements de couleur d'accent, de bordure et d'opacité lors du survol ou du focus clavier. Aucune animation décorative en boucle n'est présente.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

Le ton est professionnel, direct et authentique, entièrement rédigé en français. Les intitulés de boutons sont explicites (« Voir mes projets », « Me contacter », « Code », « Démo »), sans jargon marketing ni superlatifs creux. Les dates et intitulés suivent le format français standard.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
