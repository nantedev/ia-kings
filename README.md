# Burger King House - Site Web Restaurant Moderne

Un site web de restaurant moderne et élégant créé avec Next.js, React et Tailwind CSS.

## 🚀 Technologies Utilisées

- **Next.js**: 13.4.12
- **React**: 18.2.0
- **Tailwind CSS**: ^3.2.0
- **Lucide React**: ^0.244.0 (pour les icônes)
- **Node.js**: >=14.x

## 📋 Prérequis

Assurez-vous d'avoir Node.js installé sur votre machine (version 14.x ou supérieure).

## 🛠️ Installation

1. **Installer les dépendances**

```bash
npm install
```

## 🎯 Lancement du Projet

### Mode Développement

```bash
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

### Mode Production

```bash
# Créer le build de production
npm run build

# Lancer le serveur de production
npm start
```

## 📁 Structure du Projet

```
/
├── components/          # Composants réutilisables
│   ├── Logo.js         # Logo du restaurant avec effet layered
│   ├── Navigation.js   # Barre de navigation avec menu mobile
│   ├── Footer.js       # Pied de page avec contacts et réseaux sociaux
│   ├── HeroSlider.js   # Slider de la page d'accueil
│   ├── StorySection.js # Section histoire du restaurant
│   └── ReviewSection.js # Section des avis clients
├── pages/              # Pages Next.js
│   ├── _app.js        # Configuration globale de l'application
│   ├── _document.js   # Document HTML personnalisé
│   ├── index.js       # Page d'accueil
│   └── menu.js        # Page menu
├── styles/            # Fichiers de styles
│   └── globals.css    # Styles globaux et Tailwind
├── public/            # Assets statiques
├── next.config.js     # Configuration Next.js
├── tailwind.config.js # Configuration Tailwind CSS
└── postcss.config.js  # Configuration PostCSS
```

## 🎨 Palette de Couleurs

- **Rouge Principal** (#EC1C24): Couleur principale du brand
- **Jaune Secondaire** (#F2A900): Accents et boutons
- **Bleu Accent** (#004F9F): Éléments décoratifs
- **Noir Dark** (#2D2926): Textes et fond
- **Beige Background** (#F5E6C8): Fond des sections
- **Blanc Light** (#FFFFFF): Textes clairs

## 🌟 Fonctionnalités

- ✅ Design responsive (mobile-first)
- ✅ Slider automatique sur la page d'accueil
- ✅ Navigation sticky avec effet au scroll
- ✅ Menu hamburger pour mobile
- ✅ Animations et transitions fluides
- ✅ Images optimisées avec Next.js Image
- ✅ Section avis clients
- ✅ Page menu avec grille responsive
- ✅ Footer avec réseaux sociaux

## 📱 Pages

1. **Accueil** (`/`)
   - Slider hero avec 3 images
   - Section "Notre Histoire"
   - Section "Avis Clients"

2. **Menu** (`/menu`)
   - Grille de produits responsive
   - Tags (Populaire, Nouveau, etc.)
   - Boutons de commande

## 🎯 Optimisations

- Images optimisées avec Next.js Image component
- Transitions CSS pour de meilleures performances
- Mobile-first responsive design
- Smooth scroll navigation
- SEO optimisé avec balises meta

## 📝 Scripts Disponibles

```bash
npm run dev      # Lancer en mode développement
npm run build    # Créer un build de production
npm start        # Lancer le serveur de production
npm run lint     # Vérifier le code avec ESLint
```

## 🌐 Navigation

- **Accueil**: Page principale avec slider
- **Notre Histoire**: Section présentant l'histoire du restaurant
- **Menu**: Page listant tous les burgers disponibles
- **Avis**: Section des témoignages clients
- **Contact**: Informations de contact dans le footer

## 💡 Personnalisation

Pour personnaliser le site:

1. **Modifier les couleurs**: Éditez `tailwind.config.js`
2. **Changer les images**: Mettez à jour les URLs dans les composants
3. **Modifier le contenu**: Éditez directement les composants
4. **Ajouter des produits**: Modifiez le tableau `menuItems` dans `pages/menu.js`

## 📄 License

Projet créé pour Burger King House - Tous droits réservés.

---

Développé avec ❤️ pour Burger King House
