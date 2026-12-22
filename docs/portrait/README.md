# Portrait

`photo-profil.webp` est le portrait illustré d'origine (320 × 320). L'identité visuelle du site en est tirée.

## Palette

| Token (`frontend/src/index.css`) | Couleur | Origine |
| --- | --- | --- |
| `iris` | `#8fd0b0` | Vert des yeux, éclairci (accueil, contact) |
| `shirt` | `#3d4c69` | Bleu exact du t-shirt (section « À propos », dessins des projets) |
| `ink` | `#191714` | Brun des cheveux (textes sur fond vert) |
| `skin` | `#f0c3a2` | Teinte de la peau, éclaircie (section « Passions », détails des dessins ; foncée en `#c67c52` pour les stages de la frise, sur fond clair) |
| `paper` | `#f7f1ea` | Blanc chaud, seule couleur ajoutée (étiquette du t-shirt, section « Parcours ») |

`shirt` doit rester **exactement** la couleur du t-shirt : le bas du portrait se fond dans la section suivante. Changer l'un sans l'autre fait apparaître une coupure.

## Calques du site

Dans `frontend/src/assets/portrait/`, en 1280 × 1280, même cadrage :

- `tete.webp` : tête et cou, iris effacés, peau prolongée sous le col pour que la tête puisse pencher ;
- `corps.webp` : t-shirt, posé par-dessus.

`tete.webp` sert aussi au personnage du mini-jeu (`frontend/src/components/RunnerScene.tsx`), avec des yeux simplifiés.

Les iris, le blanc des yeux et les paupières fermées sont redessinés en SVG dans `frontend/src/components/LivingPortrait.tsx`, dans le même repère de 1280 × 1280.

L'original a été agrandi quatre fois avec Real-ESRGAN (modèle `realesrgan-x4plus-anime`), puis séparé en deux calques. Si le portrait change, il faut refaire ces calques et recalculer le contour des yeux. Avec une version d'origine en plus haute définition, l'agrandissement devient inutile.
