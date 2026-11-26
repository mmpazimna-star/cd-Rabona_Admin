# RABONA — espace d’administration

Interface web d’administration responsive, distincte de l’application mobile. La disposition s’inspire du modèle fourni : navigation latérale, barre supérieure, cartes synthétiques et panneaux en colonnes. L’interface est en français et s’ouvre sur le thème sombre.

## Structure du code source

```text
src/
├── components/   # Composants communs (icônes, badges)
├── pages/        # Écran d’administration et ses vues
├── services/     # Données de démonstration
├── hooks/        # Hooks React partagés (notifications)
└── styles/       # Styles globaux et styles de l’application
```

`src/App.jsx` reste le point d’entrée React et délègue l’écran à `pages/AdminPage.jsx`.

## Démarrer

Depuis le dossier `frontend` :

```sh
npm install
npm run dev
```

Le formulaire de connexion et le bouton **Accéder à la démo administrateur** ouvrent une démonstration locale. Les comptes, matchs, équipes, compétitions, articles et récupérations affichés sont des données d’exemple conservées uniquement en mémoire pendant la session. Cette démonstration ne fournit pas d’authentification réelle et n’écrit pas dans MongoDB.

## Fonctionnalités de démonstration

- Tableau de bord, statistiques, alertes et bascule clair/sombre.
- Gestion des utilisateurs : attribution/retrait du rôle admin et blocage/réactivation.
- Gestion des matchs : score, date et état (à venir, en cours, terminé, reporté, annulé), avec indicateur de correction manuelle.
- Ajout, modification et suppression des équipes, compétitions et articles. Les articles exigent une source et un lien HTTP(S).
- Historique illustratif et bouton de relance simulé.

## Intégrations à configurer

L’API Football Data et MongoDB ne sont pas encore connectés. Avant d’utiliser cette interface en production, il faut brancher le backend à l’API du fournisseur avec ses identifiants, configurer `MONGODB_URI`, puis remplacer les données locales et l’accès de démonstration par des routes API et une authentification administrateur sécurisée. Ne placez aucune clé fournisseur dans le code du navigateur.
