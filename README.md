# Vane Solutions - Analyse vidéo IA pour l'escrime

Application web moderne pour l'analyse vidéo IA de l'escrime, conçue pour les coachs et académies.

## 🚀 Technologies

- **Next.js 16** avec App Router
- **TypeScript**
- **Tailwind CSS** (v4)
- **React**

## 📁 Structure du projet

```
├── app/                    # Pages Next.js (App Router)
│   ├── page.tsx           # Landing page
│   ├── produit/           # Page produit
│   ├── coach/             # Dashboard coach
│   ├── athlete/[id]/      # Profil athlète (dynamique)
│   ├── academies/         # Page académies
│   ├── tarifs/            # Page tarifs
│   ├── a-propos/          # Page à propos
│   └── contact/           # Page contact
├── components/            # Composants réutilisables
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Button.tsx
│   ├── StatCard.tsx
│   └── FeatureCard.tsx
└── public/                # Assets statiques
```

## 🎨 Design

- **Thème**: Dark par défaut
- **Couleurs principales**: 
  - Bleu électrique (#00d4ff) pour les CTAs
  - Vert néon (#00ff88) pour les accents
  - Fond sombre (#0a0a0a)
- **Style**: Inspiré des outils d'analyse sportive (Hudl, Second Spectrum)

## 🚀 Démarrage

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build

# Lancer en production
npm start
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📄 Pages disponibles

- `/` - Landing page
- `/produit` - Détails du produit
- `/coach` - Dashboard coach
- `/athlete/[id]` - Profil athlète
- `/academies` - Page académies
- `/tarifs` - Tarifs
- `/a-propos` - À propos
- `/contact` - Contact

## 📝 Notes

- Toutes les données sont mockées (pas de backend)
- Les graphiques sont des visualisations statiques
- Le formulaire de contact affiche une confirmation mais n'envoie pas réellement de données

## 🎯 Fonctionnalités

- ✅ Navigation responsive avec menu mobile
- ✅ Dashboard coach avec statistiques
- ✅ Profils d'athlètes avec patterns détectés
- ✅ Pages marketing complètes
- ✅ Design moderne et professionnel
- ✅ Interface en français
