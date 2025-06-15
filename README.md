# 🎁 Tirage Concours

Un outil de **tirage au sort pour concours Facebook / Instagram**, construit avec **Next.js 14**, **TypeScript** et **Tailwind CSS**. Il vérifie automatiquement les critères de participation (commentaires, tags, likes) à partir des **vraies interactions** récupérées via l'**API officielle Meta Graph API**, puis tire au sort un ou plusieurs gagnants parmi les participants valides.

> ⚠️ Ce projet ne réalise **aucune action automatique** sur Facebook/Instagram (pas de faux likes, commentaires ou tags). Il ne fait que **lire** les interactions déjà existantes sur votre post, via votre propre token d'accès. Automatiser de fausses interactions violerait les [conditions d'utilisation de Meta](https://developers.facebook.com/policy/) et peut entraîner la suspension de votre compte ou de votre application.

## ✨ Fonctionnalités

- 🔗 Connexion à un post Facebook ou un média Instagram via la Graph API (token personnel)
- 💬 Récupération des commentaires et détection des amis tagués
  - Facebook : tags détectés via le champ officiel `message_tags`
  - Instagram : tags détectés via les mentions `@pseudo` dans le texte du commentaire
- ❤️ Récupération des réactions/likes (Facebook uniquement — voir limitations ci-dessous)
- ✅ Définition de critères de participation personnalisés (commentaire requis, nombre de tags minimum, like requis, abonnement à la page requis)
- 📊 Tableau de tous les participants avec leur statut (valide / invalide + raison)
- 🎲 Tirage au sort aléatoire d'un ou plusieurs gagnants parmi les participants valides
- 📥 Export CSV des résultats complets (pour preuve/transparence du concours)

## ⚠️ Limitations importantes de l'API (à lire avant utilisation)

Meta restreint volontairement certaines données pour protéger la vie privée des utilisateurs. Concrètement :

| Critère | Statut |
|---|---|
| Commentaire sur un post Facebook | ✅ Automatique et fiable (`/comments`) |
| Tags dans un commentaire Facebook | ✅ Automatique et fiable (`message_tags`) |
| Like/réaction sur un post Facebook | ✅ Automatique, si vous êtes admin de la Page (`pages_read_engagement`) |
| Commentaire Instagram | ✅ Automatique (compte Business/Creator requis) |
| Tags dans un commentaire Instagram | ⚠️ Approximatif : extraits du texte (`@pseudo`), pas de champ structuré officiel |
| Like sur un post/média Instagram | ❌ Non exposé par l'API — vérification manuelle via case à cocher |
| "Suit / aime la page" (Facebook ou Instagram) | ❌ Non exposé par l'API pour des utilisateurs externes — vérification manuelle |

Pour les critères non automatisables, l'outil affiche une **case à cocher manuelle** afin que vous puissiez confirmer vous-même après une vérification visuelle, ou importer une liste externe.

## 🔑 Prérequis pour utiliser l'API

1. Créer une application sur [developers.facebook.com](https://developers.facebook.com/)
2. Lier votre Page Facebook (et éventuellement votre compte Instagram Business/Creator connecté à cette Page)
3. Générer un token d'accès avec les permissions :
   - `pages_read_engagement` (commentaires + réactions Facebook)
   - `instagram_basic` + `instagram_manage_comments` (commentaires Instagram)
4. Récupérer l'ID du post (Facebook) ou l'ID du média (Instagram) via l'[Explorateur Graph API](https://developers.facebook.com/tools/explorer/)

## 🚀 Installation

Prérequis : [Node.js](https://nodejs.org/) 18.17 ou supérieur.

```bash
git clone https://github.com/<votre-utilisateur>/tirage-concours.git
cd tirage-concours
npm install
npm run dev
```

L'application est disponible sur [http://localhost:3000](http://localhost:3000).

## 🏗️ Build de production

```bash
npm run build
npm run start
```

## 🔒 Sécurité du token d'accès

Dans cette version de démonstration, le token est saisi directement dans le navigateur et transmis à une route API interne (`/api/facebook/...`) qui la relaie vers Meta — il n'est **jamais stocké** côté serveur ni dans une base de données. Pour un usage en production récurrent, il est recommandé de :

- Stocker le token dans une variable d'environnement serveur (`.env.local`) plutôt que de le saisir à chaque fois
- Mettre en place un flux OAuth complet avec rafraîchissement de token longue durée

## 🧱 Stack technique

| Techno | Usage |
|---|---|
| [Next.js 14](https://nextjs.org/) (App Router + Route Handlers) | Framework React + API |
| [TypeScript](https://www.typescriptlang.org/) | Typage statique |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Zustand](https://github.com/pmndrs/zustand) | Gestion d'état global |
| [PapaParse](https://www.papaparse.com/) | Export CSV |
| [lucide-react](https://lucide.dev/) | Icônes |

## 📂 Structure du projet

```
tirage-concours/
├── app/
│   ├── api/
│   │   ├── facebook/comments/route.ts   # Proxy Graph API : commentaires FB
│   │   ├── facebook/reactions/route.ts  # Proxy Graph API : réactions FB
│   │   └── instagram/comments/route.ts  # Proxy Graph API : commentaires IG
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ConnectionForm.tsx       # Étape 1 : token + ID du post
│   ├── CriteriaSelector.tsx     # Étape 2 : critères du concours
│   ├── ParticipantsTable.tsx    # Étape 3 : liste + statut de validité
│   ├── WinnerDrawCard.tsx       # Étape 4 : tirage au sort
│   └── ExportButton.tsx         # Export CSV
├── lib/
│   └── participantsBuilder.ts   # Fusion commentaires/réactions -> participants
├── store/
│   └── useGiveawayStore.ts      # Store Zustand (settings, critères, participants)
└── types/
    └── giveaway.ts               # Types + logique de validation des critères
```

## 🗺️ Pistes d'amélioration

- [ ] Authentification OAuth complète (éviter la saisie manuelle du token)
- [ ] Historique des tirages au sort passés
- [ ] Notification automatique du gagnant par message privé (via API officielle, avec consentement)
- [ ] Import CSV pour les critères vérifiés manuellement en masse
- [ ] Support de TikTok (API officielle TikTok for Developers)

## 📝 Licence

Ce projet est sous licence [MIT](./LICENSE).
