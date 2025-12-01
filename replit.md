# Go&Fun - Plateforme B2B

## Apercu du projet

Application web B2B de gestion de stock, commandes et livraisons pour la boisson energisante "Go&Fun".

### Stack technique
- **Frontend**: React 18 + TypeScript + React Router 7 (data router)
- **Styling**: TailwindCSS + DaisyUI avec theme personnalise "goandfun"
- **Backend**: Express.js + Node.js
- **Base de donnees**: In-memory storage (pret pour PostgreSQL)

## Structure du projet

```
client/
  src/
    features/           # Organisation par fonctionnalite metier
      auth/            # Authentification (login)
      dashboard/       # Tableau de bord
      orders/          # Gestion des commandes
      clients/         # Gestion des clients
      products/        # Catalogue produits
      stock/           # Gestion du stock
      deliveries/      # Suivi des livraisons
      reports/         # Rapports et statistiques
      settings/        # Parametres
      users/           # Gestion utilisateurs
      layout/          # Layouts (AppLayout, ClientLayout, DriverLayout)
      public/          # Pages publiques (validation client, webapp livreur)
    lib/               # Utilitaires (API, auth context)
    components/ui/     # Composants Shadcn/ui
    pages/             # Pages de fallback
server/
  routes.ts           # Routes API Express
  storage.ts          # Interface de stockage
shared/
  schema.ts           # Types et schemas partages
```

## Systeme de roles

| Role | Description | Acces |
|------|-------------|-------|
| `admin` | Administrateur | Acces complet |
| `commercial` | Commercial | Dashboard, Commandes, Clients |
| `gestionnaire_entrepot` | Gestionnaire entrepot | Dashboard, Commandes, Produits, Stock, Livraisons |

## Routes

### Routes internes (`/app`)
- `/app` - Tableau de bord
- `/app/orders` - Commandes
- `/app/clients` - Clients
- `/app/products` - Produits
- `/app/stock` - Stock
- `/app/deliveries` - Livraisons
- `/app/reports` - Rapports (admin)
- `/app/users` - Utilisateurs (admin)
- `/app/settings` - Parametres (admin)

### Routes publiques
- `/client/:token` - Validation de commande par le client
- `/driver/:token` - WebApp livreur (missions, historique, profil)

## Theme DaisyUI

Le theme "goandfun" utilise une palette vert/blanc/gris:
- **Primary**: Vert Go&Fun (#16a34a)
- **Secondary**: Gris (#6b7280)
- **Accent**: Vert clair (#22c55e)
- **Base**: Blanc et gris clair

Theme sombre disponible: "goandfun-dark"

## Comptes de test

| Username | Password | Role |
|----------|----------|------|
| `admin` | `admin` | Administrateur |
| `commercial` | `commercial` | Commercial |
| `warehouse` | `warehouse` | Gestionnaire entrepot |

## Demarrage

```bash
npm run dev
```

L'application demarre sur le port 5000.

## Couche API

L'abstraction API est definie dans `client/src/lib/api.ts`. Elle est prete pour etre connectee a un backend reel:

- `api.auth` - Authentification
- `api.users` - Gestion utilisateurs
- `api.clients` - Gestion clients
- `api.products` - Catalogue produits
- `api.orders` - Commandes
- `api.deliveries` - Livraisons
- `api.drivers` - Livreurs
- `api.dashboard` - Statistiques

## Prochaines etapes

1. Connecter la couche API au backend Express
2. Implementer la persistance avec PostgreSQL
3. Ajouter l'authentification JWT
4. Implementer les graphiques avec Recharts
5. Ajouter les notifications en temps reel
