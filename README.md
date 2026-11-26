# RABONA

Espace d’administration web RABONA pour la gestion de la communauté et du contenu football. Cette interface admin est distincte de l’application mobile.

## Structure

- `frontend/` : interface React/Vite en français.
- `backend/` : serveur Express existant, à relier aux données de production.

## Lancer l’interface

```sh
cd frontend
npm install
npm run dev
```

Le front-end actuel est une démonstration interactive : les données et l’accès administrateur sont simulés côté navigateur. L’API Football Data et MongoDB ne sont pas encore connectés. Voir [frontend/README.md](frontend/README.md) pour le périmètre et les intégrations à configurer avant une mise en production.
