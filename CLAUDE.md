# Portfolio

Site portfolio personnel. Monorepo sans workspaces npm : chaque application a son propre `package.json`, ses commandes se lancent depuis son dossier.

## Applications
| Dossier | Rôle | Détails |
| --- | --- | --- |
| `frontend/` | Interface React 19 + TypeScript + Tailwind v4 (Vite) | `frontend/CLAUDE.md` |
| `backend/` | **Pas encore créé.** À ajouter seulement si une base de données devient nécessaire : Node + TypeScript (skill `dev-agents:stack-node`) | — |

Identité visuelle : sobre et professionnelle, décrite dans `frontend/CLAUDE.md` (section « Identité visuelle »). Maquettes de départ : `docs/maquettes/`, gardées pour l'historique (voir son `README.md`).

Quand le backend existera : créer `backend/CLAUDE.md`, et en dev faire passer les appels du front par un proxy `/api` dans `frontend/vite.config.ts` plutôt que d'écrire l'URL du backend en dur.

## Conventions
- Commits, branches et PR : Conventional Commits, en français (skill `dev-agents:conventions`). Pas encore d'historique dans le dépôt : la convention par défaut du plugin s'applique.
- Avant chaque commit : skill `dev-agents:commit` (relecture par l'agent `dev-agents:code-reviewer`).
