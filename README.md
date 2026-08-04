# Daily Habits

Application de suivi d'habitudes quotidiennes permettant d'organiser ses journées, suivre ses objectifs et visualiser sa progression.

L'objectif de **Daily Habits** est de proposer un espace personnel pour améliorer ses routines grâce au suivi des habitudes, à la planification et aux statistiques.

---

# Fonctionnalités

## Gestion des habitudes

- Création d'habitudes quotidiennes
- Suivi de progression
- Validation des objectifs
- Historique des habitudes


## Calendrier

- Visualisation des journées
- Organisation des activités
- Planification des tâches
- Ajout prévu de tâches avec horaires


## Journal

- Notes quotidiennes
- Suivi personnel
- Historique des entrées


## Statistiques

- Analyse de progression
- Visualisation des résultats
- Suivi des objectifs


## Système de récompenses

- Badges
- Objectifs atteints
- Motivation par progression

---

# Architecture du projet

Le projet est organisé en plusieurs parties :

```
Daily-habits/

├── frontend/
│   Application web React
│
├── backend/
│   API et gestion des données
│
├── README.md
│   Documentation générale
│
└── .gitignore
```

---

# Technologies

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS


## Backend

À venir :

- API REST
- Gestion utilisateurs
- Base de données

---

# Installation

## Cloner le projet

```bash
git clone https://github.com/Callypsops5/Daily-habits.git
```

Entrer dans le projet :

```bash
cd Daily-habits
```

---

# Installation Frontend

Aller dans le dossier frontend :

```bash
cd frontend
```

Installer les dépendances :

```bash
npm install
```

Lancer le serveur :

```bash
npm run dev
```

L'application sera disponible sur :

```
http://localhost:5173
```

---

# Structure Git

Le projet utilise plusieurs branches.

## main

Branche stable contenant les versions validées.

## daily-V2

Branche de développement actuelle.

Elle contient :

- migration Vite
- nouvelle architecture frontend
- développement des nouvelles fonctionnalités

---

# Workflow Git

Créer une nouvelle fonctionnalité :

```bash
git checkout -b nom-fonctionnalite
```

Ajouter les modifications :

```bash
git add .
```

Créer un commit :

```bash
git commit -m "Description modification"
```

Envoyer sur GitHub :

```bash
git push origin nom-fonctionnalite
```

Fusionner dans main après validation :

```bash
git checkout main
git merge nom-fonctionnalite
git push origin main
```

---

# Organisation des dossiers

```
frontend/

src/

├── components/
│   Composants réutilisables

├── pages/
│   Pages principales

├── data.ts
│   Données temporaires

├── types.ts
│   Types TypeScript

└── utils.ts
    Fonctions utilitaires
```

---

# Roadmap

## Terminé

- [x] Création du frontend React
- [x] Migration vers Vite
- [x] Configuration TypeScript
- [x] Mise en place Tailwind CSS
- [x] Pages principales
- [x] Navigation


## En cours

- [ ] Calendrier interactif
- [ ] Ajout de tâches par date
- [ ] Gestion des horaires
- [ ] Sauvegarde des données


## Prévu

- [ ] Backend API
- [ ] Authentification utilisateur
- [ ] Base de données
- [ ] Synchronisation cloud
- [ ] Version mobile

---

# Documentation

Documentation disponible :

- `README.md`
  Documentation générale du projet

- `frontend/README.md`
  Documentation technique du frontend

---

# Auteur

Projet personnel **Daily Habits**
