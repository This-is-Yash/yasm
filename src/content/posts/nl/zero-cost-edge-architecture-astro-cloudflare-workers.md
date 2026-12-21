---
title: "Edge-architectuur zonder kosten: Astro op Cloudflare Workers"
description: "Hoe je een Astro 7-techniekblog met @astrojs/cloudflare inricht voor snelle edge-levering, vooraf gerenderde HTML en ₹0 infrastructuurkosten."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "nl"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 min"
featured: true
draft: false
---

De meeste persoonlijke technische blogs hebben geen continu draaiende container of beheerde database nodig. Wat ze wel nodig hebben is een snelle wereldwijde TTFB, voorspelbare builds en nul maandelijkse verrassingen.

Door **Astro** te combineren met **Cloudflare Workers** krijg je zowel statische CDN-snelheid als een optionele edge-runtime voor toekomstige dynamische functies.

## Standaard prerenderen, SSR alleen waar nodig

Zelfs wanneer `@astrojs/cloudflare` op `output: 'server'` staat, kunnen afzonderlijke pagina's tijdens de build statisch worden voorgerenderd:

```ts
export const prerender = true;
```

Met die ene regel compileert Astro je homepage, categorieën en `Markdown`-artikelen naar statische assets uit de Cloudflare edge-cache, terwijl dynamische routes klaarstaan voor `workerd`.

## Afbeeldingen zonder extra bindings

Voor een minimalistisch blog zonder extra kosten voorkomt `passthrough` dat je een extra Cloudflare Images-binding hoeft in te richten:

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

## Geheimen buiten de repository houden

Toekomstige analytics-ID's of CMS-tokens horen in omgevingsvariabelen en nooit in broncodebeheer:

- Zet `.env` en `.dev.vars` in `.gitignore`.
- Documenteer alleen niet-gevoelige namen in `.env.example`.
- Beschouw `PUBLIC_*` als zichtbaar in de browser en houd tokens strikt server-side of in CI.

> Goede architectuur begint met wat je besluit **niet** te provisionen. Minder bewegende delen betekent snellere builds, lagere latency en eenvoudiger debuggen.
