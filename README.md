# TeSea

Site web de présentation de TeSea, construit avec Next.js, React et Tailwind CSS.
Il présente les pôles d’expertise, les actualités, les équipes, les partenaires,
les réalisations et les contacts de l’entreprise.

## Fonctionnalités

- Page d’accueil avec présentation de l’écosystème TeSea
- Quatre pôles d’expertise : innovation, talents, incubation et solutions
- Navigation desktop avec menus déroulants
- Menu mobile et recherche avec raccourci clavier `Ctrl+K` / `Cmd+K`
- Pages À propos : équipe, effectif, vision, partenariats, incubés et réalisations
- Actualités, blog et fiches détaillées
- Pages de contact et formulaires de demande
- Pages dédiées aux membres de l’équipe
- Interface responsive avec Tailwind CSS
- Couleurs centralisées dans `src/app/globals.css`

## Technologies

- Next.js 16
- React 19
- TypeScript 5
- Tailwind CSS 4
- Lucide React et React Icons
- Docker / Docker Compose

## Prérequis

- Node.js 26 (LTS) ou supérieur
- npm
- Docker et Docker Compose (optionnels)

## Installation locale

Installer les dépendances :

```bash
npm ci
```

Lancer le serveur de développement :

```bash
npm run dev
```

Le site est accessible à l’adresse [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

```bash
npm run dev      # Serveur de développement
npm run build    # Build de production
npm run start    # Serveur Next.js de production
npm run lint     # Analyse ESLint
```

## Build de production

Créer le build :

```bash
npm run build
```

Puis lancer l’application :

```bash
npm run start
```

## Exécution avec Docker

Construire et démarrer le conteneur :

```bash
docker compose up --build
```

Le site est disponible sur [http://localhost:3000](http://localhost:3000).
L’image Docker utilise Node.js 26 Alpine pour les étapes d’installation, de build
et d’exécution. Pour sélectionner un autre tag d’image Node.js, définissez
`NODE_VERSION` dans l’environnement avant de lancer Compose.

Pour exécuter les conteneurs en arrière-plan :

```bash
docker compose up --build -d
```

Pour arrêter les services :

```bash
docker compose down
```

## Structure du projet

```text
src/
├── app/                 # Routes, pages et mise en page Next.js
├── components/          # Composants réutilisables
└── data/                # Données de navigation, pôles, équipe et actualités
public/
└── images/              # Images du site
```

## Routes principales

- `/` : accueil
- `/apropos/quisommesnous` : présentation de TeSea
- `/apropos/notreeffectif` : équipe
- `/apropos/lesincubes` : projets incubés
- `/apropos/nosrealisations` : réalisations
- `/apropos/partenariats` : partenariats
- `/actualites` : actualités
- `/blog/[slug]` : article de blog
- `/poles/pole1` à `/poles/pole4` : pôles d’expertise
- `/contact` : formulaire de contact
- `/mentions-legales` : mentions légales
