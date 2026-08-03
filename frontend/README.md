# Daily Habits - Frontend

Interface utilisateur de l'application **Daily Habits**.

Le frontend est une application web développée avec React permettant de gérer ses habitudes quotidiennes, son calendrier, son journal et de visualiser sa progression.

---

## Technologies utilisées

- **React** - Bibliothèque d'interface utilisateur
- **TypeScript** - Typage statique JavaScript
- **Vite** - Outil de build et serveur de développement
- **Tailwind CSS** - Framework CSS utilitaire
- **React Router** - Gestion des pages (si activé)

---

# Installation

Depuis le dossier frontend :

```bash
npm install
```

---

# Lancer le serveur de développement

```bash
npm run dev
```

L'application sera disponible sur :

```
http://localhost:5173
```

---

# Créer une version production

```bash
npm run build
```

Tester la version production :

```bash
npm run preview
```

---

# Structure du projet

```
frontend/

├── src/
│
│   ├── main.tsx
│   │   Point d'entrée de l'application React
│   │
│   ├── App.tsx
│   │   Composant principal de l'application
│   │
│   ├── index.css
│   │   Styles globaux et configuration Tailwind
│   │
│   ├── vite-env.d.ts
│   │   Déclarations TypeScript pour Vite
│
│
│   ├── components/
│   │
│   │   └── Sidebar.tsx
│   │       Menu latéral de navigation
│
│
│   ├── pages/
│   │
│   │   ├── Dashboard.tsx
│   │   │   Tableau de bord principal
│   │   │
│   │   ├── Habits.tsx
│   │   │   Gestion des habitudes
│   │   │
│   │   ├── Calendar.tsx
│   │   │   Calendrier des activités
│   │   │
│   │   ├── Journal.tsx
│   │   │   Journal quotidien
│   │   │
│   │   ├── Stats.tsx
│   │   │   Statistiques et progression
│   │   │
│   │   └── Badges.tsx
│   │       Système de récompenses
│
│
│   ├── data.ts
│   │   Données temporaires de l'application
│   │
│   ├── types.ts
│   │   Types TypeScript partagés
│   │
│   └── utils.ts
│       Fonctions utilitaires
│
│
├── index.html
│   Page HTML principale
│
├── package.json
│   Dépendances et scripts npm
│
├── vite.config.ts
│   Configuration Vite
│
├── tsconfig.json
│   Configuration TypeScript
│
└── .gitignore
    Fichiers ignorés par Git
```

---

# Organisation des pages

## Dashboard

Vue générale de l'utilisateur :

- résumé des habitudes
- progression
- objectifs du jour


## Habits

Gestion des habitudes :

- création d'habitudes
- suivi quotidien
- validation des objectifs


## Calendar

Gestion du calendrier :

- affichage des dates
- planification des activités
- ajout futur de tâches avec horaires


## Journal

Espace personnel :

- notes quotidiennes
- suivi des ressentis
- historique


## Stats

Visualisation :

- progression
- graphiques
- statistiques personnelles


## Badges

Système de récompenses :

- objectifs atteints
- progression utilisateur

---

# Alias d'import

Le projet utilise un alias pour simplifier les imports.

Configuration :

```ts
@
```

correspond au dossier :

```
src/
```

Exemple :

```tsx
import Sidebar from "@/components/Sidebar";
```

au lieu de :

```tsx
import Sidebar from "../../components/Sidebar";
```

---

# Variables d'environnement

Les variables locales doivent être placées dans :

```
.env
```

Elles ne doivent jamais être envoyées sur Git.

Les fichiers `.env*` sont ignorés grâce au `.gitignore`.

---

# Git

Branche principale de développement :

```
daily-V2
```

Commandes principales :

Ajouter les modifications :

```bash
git add .
```

Créer un commit :

```bash
git commit -m "Description modification"
```

Envoyer vers GitHub :

```bash
git push origin daily-V2
```

---

# Roadmap Frontend

Fonctionnalités prévues :

- [x] Migration vers Vite
- [x] Interface Dashboard
- [x] Gestion des habitudes
- [x] Pages principales
- [ ] Calendrier interactif
- [ ] Ajout de tâches par date
- [ ] Gestion des horaires
- [ ] Sauvegarde utilisateur
- [ ] Connexion avec API backend
- [ ] Mode mobile amélioré

---

# Contribution

Avant toute modification :

1. Créer une branche :

```bash
git checkout -b nouvelle-fonctionnalite
```

2. Effectuer les changements

3. Tester :

```bash
npm run build
```

4. Faire un commit clair

```bash
git commit -m "Ajout nouvelle fonctionnalité"
```
