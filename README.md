# BookShelf Pro API

API Node.js + MongoDB servant de backend pour l'évaluation Angular « BookShelf Pro ».

## Fonctionnalités

- Gestion complète des livres : liste paginée, recherche, tri, création, consultation, édition, suppression.
- Validation stricte des données (titres, auteurs, URL de couverture, nombre de pages, chapitres, etc.).
- Gestion des chapitres et du code d’intégration d’aperçu (iframe) pour chaque livre.
- Gestion des erreurs centralisée avec messages explicites.
- CORS configurable pour autoriser le front Angular.

## Prérequis

- Node.js ≥ 18
- npm ≥ 9
- Une instance MongoDB accessible (locale ou distante)

## Configuration

Créez un fichier `.env` à la racine du projet (facultatif) pour surcharger les valeurs par défaut :

```env
PORT=3004
MONGODB_URI=mongodb://127.0.0.1:27017/bookshelf-pro
CORS_ORIGIN=http://localhost:4200
```

## Installation

```bash
npm install
```

## Lancer le projet

- **Mode développement** (avec rechargement via `nodemon`) :

  ```bash
  npm run dev
  ```

- **Mode production** :

  ```bash
  npm run build
  npm start
  ```

Le serveur écoute par défaut sur `http://localhost:3004`.

## Endpoints

| Méthode | Route | Description |
| ------- | ----- | ----------- |
| `GET` | `/` | Vérification de vie du service |
| `GET` | `/books` | Liste paginée des livres (`page`, `limit`, `search`, `sortBy`, `sortOrder`) |
| `GET` | `/books/:id` | Détail d’un livre (chapitres et iframe inclus) |
| `GET` | `/books/:id/chapters` | Liste des chapitres pour un livre |
| `POST` | `/books` | Création d’un livre (`BookCreate`) |
| `PUT` | `/books/:id` | Mise à jour d’un livre (`BookUpdate`) |
| `DELETE` | `/books/:id` | Suppression d’un livre |

### Modèles de données

```ts
interface Chapter {
  id: number;
  title: string;
}

interface Book {
  _id: string;
  title: string;
  author: string;
  coverUrl: string;
  pageCount: number; // >= 1
  publisher: string;
  previewEmbedHtml?: string; // balise <iframe> complète
  chapters: Chapter[];
}
```

### Exemples de requêtes

**Création**

```http
POST /books
Content-Type: application/json

{
  "title": "Designing Data-Intensive Applications",
  "author": "Martin Kleppmann",
  "coverUrl": "https://example.com/covers/ddia.jpg",
  "pageCount": 616,
  "publisher": "O'Reilly",
  "previewEmbedHtml": "<iframe src=\"https://example.com/preview\"></iframe>",
  "chapters": [
    { "id": 1, "title": "Reliable, Scalable, and Maintainable Applications" },
    { "id": 2, "title": "Data Models and Query Languages" }
  ]
}
```

**Réponse (201)**

```json
{
  "_id": "6610c2f9f4abfc1fa8c88f26",
  "title": "Designing Data-Intensive Applications",
  "author": "Martin Kleppmann",
  "coverUrl": "https://example.com/covers/ddia.jpg",
  "pageCount": 616,
  "publisher": "O'Reilly Media",
  "previewEmbedHtml": "<iframe src=\"https://example.com/preview\"></iframe>",
  "chapters": [
    { "id": 1, "title": "Reliable, Scalable, and Maintainable Applications" }
  ]
}
```

## Structure du projet

```
src/
├── config/          # Gestion des variables d’environnement
├── controllers/     # Logique métier des routes
├── middleware/      # Middlewares communs (erreurs, validation)
├── models/          # Schémas Mongoose + interfaces TS
├── routes/          # Définition des routes Express
├── utils/           # Helpers génériques
└── validators/      # Règles de validation express-validator
```

## Tests et qualité

- `npm run lint` pour analyser la qualité TypeScript/ESLint.

## Notes

- Toutes les réponses d’erreur utilisent un format JSON `{ "message": string, "details"?: any }`.
- Les validations front doivent correspondre aux règles utilisées par l’API pour garantir une UX cohérente.
