# Maquettes

> **Historique.** Ces maquettes ont servi à la première version du site. Le site a depuis été entièrement redessiné (thème « session avec un agent IA », décrit dans `frontend/CLAUDE.md`, section « Design ») : elles ne sont plus la référence visuelle, et les écarts d'animation listés plus bas ne concernent que cette première version.

Maquettes générées avec Google Stitch : référence visuelle pour l'intégration de la première version du frontend.

| Fichier | Contenu |
| --- | --- |
| `captures/desktop-1440.webp` | Page complète en desktop (1440 px) |
| `captures/mobile-390.webp` | Page complète en mobile (390 px) |
| `captures/mobile-390-menu-ouvert.webp` | Mobile avec le menu ouvert |
| `desktop-1440.html`, `mobile-390.html` | Code exporté par Stitch (HTML + Tailwind) |
| `design-system.md` | Couleurs, typographie, espacements, rayons, animations |
| `images/` | Portrait et captures de projets utilisés par les maquettes |

## Ouvrir les maquettes HTML

Ouvrir `desktop-1440.html` ou `mobile-390.html` dans un navigateur, avec une connexion internet : Tailwind est chargé depuis `cdn.tailwindcss.com` et la police Inter depuis Google Fonts. Sans accès à ces sites, se fier aux captures.

Les captures ont été générées localement : Tailwind v3 compilé avec la config inline des fichiers HTML, rendu Playwright, densité 2x pour le mobile. Elles peuvent différer très légèrement du rendu par le CDN.

## À savoir avant d'intégrer

- **Le contenu est fictif.** Nom (« Thomas Moreau »), e-mail, projets, parcours et liens sont inventés par Stitch. Ils servent de gabarit et doivent être remplacés par les vraies informations.
- **Les images sont générées par IA.** Le portrait et les captures de projets ne doivent pas être publiés sur le site : à remplacer par une vraie photo et de vraies captures.
- **Deux mises en page séparées, pas une page responsive.** Le HTML desktop n'a pas de version mobile et inversement. L'intégration React doit les fusionner en une seule page avec des breakpoints Tailwind (`md:`, `lg:`).
- **Code non réutilisable tel quel.** Tailwind v3 par CDN avec une config inline, classes dupliquées. Les tokens (couleurs, tailles de texte, espacements) sont à reporter dans le `@theme` de Tailwind v4 dans `frontend/src/index.css`.
- **Animations : écart volontaire avec la section « Motion » de `design-system.md`.** À la demande de l'utilisateur, le site ajoute des apparitions au défilement (600 à 700 ms), une entrée progressive du haut de page et un léger soulèvement des cartes au survol. Elles restent discrètes, sans boucle, et sont désactivées avec « réduire les animations ». Second écart, toujours à la demande de l'utilisateur, pour un rendu plus dynamique : quadrillage en fond du haut de page qui s'allume en cyan autour de la souris, halo cyan qui suit la souris sur les cartes de projet (et zoom léger de la capture), barre de progression de la lecture sous l'en-tête, ligne du parcours qui se remplit au défilement, soulignement animé de la navigation, léger halo lumineux (ombre courte, sans décalage) et effet d'appui du bouton principal, et apparition décalée des encadrés « À propos » et des groupes de compétences. Les halos de la souris sont des dégradés plats, sans ombre lourde ni flou d'arrière-plan. Troisième écart, demandé pour des effets en mouvement et en 3D : aurore cyan animée en WebGL derrière le haut de page (seule animation en continu, arrêtée hors écran et figée avec « réduire les animations »), cartes de projet qui s'inclinent en 3D vers la souris avec le texte et les liens en relief, rôle et titres de section qui se décodent lettre par lettre à leur arrivée à l'écran.
- `design-system.md` renvoie à un dossier `components/` qui n'a pas été exporté par Stitch : il n'existe pas.
- L'image du projet « MétéoPulse », intégrée en base64 dans l'export d'origine, a été extraite dans `images/image_5.webp` pour alléger le HTML, et toutes les images ont été converties de PNG en WebP (qualité 85) pour réduire le poids du dépôt, `src` mis à jour en conséquence. Le reste du HTML est identique à l'export.
