# Assignments App — Back-end

API REST pour la gestion des assignments, développée avec Node.js, Express et MongoDB.

## Technologies utilisées

- Node.js + Express
- MongoDB Atlas + Mongoose
- JWT (JSON Web Tokens) pour l'authentification
- bcryptjs pour le hashage des mots de passe

## Installation locale

### Prérequis
- Node.js v18+
- npm

### Étapes

1. Cloner le repo
```bash
git clone https://github.com/Dominiquetech/assignments-back.git
cd assignments-back
```

2. Installer les dépendances
```bash
npm install
```

3. Créer un fichier `.env` à la racine :
```env
PORT=3000
MONGODB_URI=votre_uri_mongodb_atlas
JWT_SECRET=votre_secret_jwt
```

4. Lancer le serveur
```bash
npm run dev
```

Le serveur tourne sur `http://localhost:3000`

## Routes API

### Authentification
| Méthode | Route | Description |
|---|---|---|
| POST | /api/auth/register | Créer un compte |
| POST | /api/auth/login | Se connecter |

### Assignments (nécessite JWT)
| Méthode | Route | Description |
|---|---|---|
| GET | /api/assignments | Liste paginée + filtres |
| GET | /api/assignments/:id | Détail d'un assignment |
| POST | /api/assignments | Créer un assignment |
| PUT | /api/assignments/:id | Modifier (admin only) |
| DELETE | /api/assignments/:id | Supprimer (admin only) |

### Paramètres de filtrage (GET /api/assignments)
- `page` — numéro de page
- `limit` — nombre par page
- `search` — recherche texte (nom, auteur, matière, remarques)
- `matiere` — filtrer par matière
- `rendu` — filtrer par statut (true/false)

## Compte admin de test
- Email : admin@admin.com
- Mot de passe : admin123

## URL de production
https://assignments-back-lxvq.onrender.com