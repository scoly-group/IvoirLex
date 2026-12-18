# IvoirLex

**Nul n'est censé ignorer la loi.**

IvoirLex est le projet de plateforme numérique dédié à l'accès à l'information juridique en Côte d'Ivoire.

## État du dépôt

Le dépôt a été initialement vide. Cette première base met en place l'architecture du site et les fondations de l'interface.

> Le cahier des charges fonctionnel détaillé n'a pas encore été retrouvé parmi les documents accessibles. Les fonctionnalités métier détaillées ne doivent donc pas être considérées comme validées tant que le CDC n'a pas été intégré.

## Stack initiale

- Next.js — App Router
- React
- TypeScript
- Tailwind CSS
- Déploiement prévu sur Vercel

## Démarrage

```bash
npm install
npm run dev
```

## Organisation

- `src/app` : routes, layout et styles globaux
- `src/components` : composants d'interface
- `src/lib` : fonctions et constantes partagées
- `public/brand` : logo et ressources de marque
- `docs` : documentation fonctionnelle et technique

## Identité visuelle

Le logo transmis par le porteur du projet est la référence officielle. Il associe la carte de la Côte d'Ivoire, la balance de justice et le livre ouvert, avec une finition or et bleu nuit.

Devise : **NUL N'EST SENSÉ IGNORER LA LOI**

Le fichier image original du logo doit être ajouté dans `public/brand/ivoirlex-logo.png` pour être utilisé sur le site.