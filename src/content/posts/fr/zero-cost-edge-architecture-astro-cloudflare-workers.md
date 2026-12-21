---
title: "Architecture Edge à Coût Zéro : Déployer Astro sur Cloudflare Workers"
description: "Comment structurer un blog technique Astro 7 avec @astrojs/cloudflare pour une diffusion edge rapide, du HTML prérendu et un coût d'infrastructure de ₹0."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "fr"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 min"
featured: true
draft: false
---

La plupart des blogs techniques personnels n'ont pas besoin d'un conteneur actif en permanence ni d'une base de données gérée. Ce qu'il leur faut vraiment, c'est un TTFB mondial rapide, des builds prévisibles et zéro surprise de facturation mensuelle.

Associer **Astro** à **Cloudflare Workers** offre la vitesse d'un CDN statique tout en conservant un runtime edge optionnel si vous ajoutez des fonctionnalités dynamiques plus tard.

## Prérendu par défaut, SSR à la demande

Lorsque `@astrojs/cloudflare` est configuré avec `output: 'server'`, chaque page de contenu peut tout de même être prérendue statiquement lors du build :

```ts
export const prerender = true;
```

Cette seule ligne permet à Astro de compiler la page d'accueil, les catégories et les articles `Markdown` en ressources statiques servies directement depuis le cache edge de Cloudflare—tandis que les routes dynamiques restent prêtes dans `workerd`.

## Gestion des images sans bindings supplémentaires

Pour un blog minimaliste à coût nul, passer `imageService` sur `passthrough` évite de provisionner un binding Cloudflare Images supplémentaire :

```js
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
});
```

## Garder les secrets hors du dépôt

Les identifiants d'analytique ou jetons CMS appartiennent aux variables d'environnement, jamais au code source :

- Ignorez `.env` et `.dev.vars` dans `.gitignore`.
- Documentez uniquement les noms de variables non sensibles dans `.env.example`.
- Considérez `PUBLIC_*` comme visible dans le navigateur et gardez les jetons côté serveur ou CI.

> Une bonne architecture commence par ce que vous choisissez de **ne pas** provisionner. Moins de pièces mobiles signifie des builds plus rapides, moins de latence et un débogage plus simple.
