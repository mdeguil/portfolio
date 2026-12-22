# Maquettes

> **Référence de structure, plus de style.** À la demande de Matéo, le site a quitté le noir et cyan des maquettes pour une identité tirée de son portrait : palette, police et animations sont décrites dans [`docs/portrait/README.md`](../portrait/README.md) et dans [`frontend/CLAUDE.md`](../../frontend/CLAUDE.md). Les maquettes restent utiles pour l'ordre des sections et le ton des textes.

Maquettes générées avec Google Stitch : référence de structure pour l'intégration du frontend.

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
- **Code non réutilisable tel quel.** Tailwind v3 par CDN avec une config inline, classes dupliquées.
- **Couleurs, police et animations : ne plus suivre `design-system.md`.** Le site actuel s'en écarte volontairement (voir l'encadré en haut de page).
- `design-system.md` renvoie à un dossier `components/` qui n'a pas été exporté par Stitch : il n'existe pas.
- L'image du projet « MétéoPulse », intégrée en base64 dans l'export d'origine, a été extraite dans `images/image_5.webp` pour alléger le HTML, et toutes les images ont été converties de PNG en WebP (qualité 85) pour réduire le poids du dépôt, `src` mis à jour en conséquence. Le reste du HTML est identique à l'export.
