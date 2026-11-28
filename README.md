# StratKIt

StratKIt est une application web moderne dédiée à la présentation de services, la gestion d’un tableau de bord et la création de comptes utilisateurs.

L’interface est construite avec React, TypeScript et Vite, avec Tailwind CSS et des composants inspirés de shadcn/ui.

## Fonctionnalités

- Présentation des services et de leurs détails
- Page de présentation de l’entreprise
- Section portfolio, tarifs, équipe et témoignages
- Formulaire de contact
- Interface de connexion et d’inscription
- Tableau de bord avec :
  - Analyse des performances
  - Gestion des produits
  - Gestion des messages
  - Gestion des clients
  - Paramètres
- Navigation adaptée aux écrans publics et administratifs
- Interface responsive

## Technologies utilisées

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Recharts](https://recharts.org/)
- [Axios](https://axios-http.com/)
- [Lucide React](https://lucide.dev/)
- [Sonner](https://sonner.emilkowal.ski/)
- ESLint

## Pages disponibles

| Route | Description |
|---|---|
| `/` | Page d’accueil |
| `/services` | Liste des services |
| `/services/:id` | Détail d’un service |
| `/Contact` | Formulaire de contact |
| `/user` | Page utilisateur |
| `/auth/sign-up` | Création de compte |
| `/auth/login` | Connexion |
| `/dashboard/analytics` | Analyse des données |
| `/dashboard/products` | Gestion des produits |
| `/dashboard/messages` | Gestion des messages |
| `/dashboard/customers` | Gestion des clients |
| `/dashboard/settings` | Paramètres |

## Installation

Prérequis :

- Node.js
- npm

Cloner le projet :

```bash
git clone https://github.com/issaniang17/StratKIt.git
cd StratKIt
```

Installer les dépendances :

```bash
npm install
```

## Utilisation

### Lancer le serveur de développement

```bash
npm run dev
```

L’application est généralement disponible à l’adresse :

```text
http://localhost:5173
```

### Générer une version de production

```bash
npm run build
```

### Prévisualiser la version de production

```bash
npm run preview
```

### Vérifier le code avec ESLint

```bash
npm run lint
```

## Structure du projet

```text
StratKIt/
├── public/                 Ressources publiques
├── src/
│   ├── assets/             Images et fichiers multimédias
│   ├── components/         Composants réutilisables
│   │   ├── authAccount/    Composants liés aux comptes
│   │   ├── forms/          Formulaires
│   │   ├── logIn_bg/       Éléments visuels d’authentification
│   │   └── ui/             Composants d’interface
│   ├── constantes/         Constantes de l’application
│   ├── layouts/            Dispositions principales
│   ├── lib/                Utilitaires
│   ├── pages/              Pages de l’application
│   │   └── dashboard/      Pages du tableau de bord
│   ├── type/               Types TypeScript
│   ├── App.tsx             Configuration des routes
│   ├── index.css           Styles globaux
│   └── main.tsx            Point d’entrée React
├── components.json         Configuration shadcn/ui
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Scripts disponibles

| Script | Commande |
|---|---|
| Développement | `npm run dev` |
| Build | `npm run build` |
| Prévisualisation | `npm run preview` |
| Lint | `npm run lint` |

## Auteur

Développé par [issaniang17](https://github.com/issaniang17).

## Licence

Ce projet ne contient pas encore de licence explicite.
